import { checkSlugs, checks, normalizeStore, platformNames } from '@/lib/site'

/**
 * Form intake for check requests, contact, newsletter and fitment chatbot requests.
 *
 * Spam protection: same-origin check, size limit, honeypot field, minimum time on form,
 * per-IP rate limit, strict field validation, and Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set.
 * Delivery: Resend (https://resend.com) — a team notification with reply-to set to the sender, plus a
 * plain acknowledgement to the sender. Emails are plain text, so submitted values can't inject HTML.
 */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Kind = 'check' | 'contact' | 'newsletter' | 'chatbot'
const KINDS: Kind[] = ['check', 'contact', 'newsletter', 'chatbot']
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/
const URLISH = /^https?:\/\/[^\s/]+\.[^\s/]+(\/\S*)?$/i
const SIZES = ['Under 500', '500–1,999', '2,000–9,999', '10,000+']
const MIN_MS = 2500
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

// Best-effort per-instance rate limit (serverless instances don't share memory; Turnstile covers the rest).
const hits = new Map<string, number[]>()
function rateLimited(key: string) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter(t => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

const json = (body: object, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
const clean = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : ''
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ')

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token, remoteip: ip })
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body }).then(r => r.json()).catch(() => ({ success: false })) as { success?: boolean }
  return Boolean(result.success)
}

async function resend(path: string, payload: object) {
  const response = await fetch(`${process.env.RESEND_API_BASE ?? 'https://api.resend.com'}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  if (!response.ok) throw new Error(`Resend ${path} ${response.status}: ${(await response.text()).slice(0, 300)}`)
}

export async function POST(request: Request) {
  // Same-origin only.
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (!origin || !host || new URL(origin).host !== host) return json({ ok: false, code: 'invalid' }, 403)
  if (Number(request.headers.get('content-length') ?? 0) > 16_000) return json({ ok: false, code: 'invalid' }, 413)

  const body = await request.json().catch(() => null) as { kind?: string; fields?: Record<string, unknown>; startedAt?: number; turnstileToken?: string } | null
  if (!body || !KINDS.includes(body.kind as Kind) || typeof body.fields !== 'object' || !body.fields) return json({ ok: false, code: 'invalid' }, 400)
  const kind = body.kind as Kind
  const f = body.fields

  // Honeypot filled or submitted implausibly fast: pretend success so bots learn nothing.
  const elapsed = Date.now() - Number(body.startedAt ?? 0)
  if (clean(f.company_website, 200) || !Number.isFinite(elapsed) || elapsed < MIN_MS) return json({ ok: true })

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  if (rateLimited(`${ip}:${kind}`)) return json({ ok: false, code: 'rate_limited' }, 429)

  if (!process.env.RESEND_API_KEY || !process.env.INTAKE_TO_EMAIL || !process.env.INTAKE_FROM_EMAIL) return json({ ok: false, code: 'not_configured' }, 503)
  if (!(await verifyTurnstile(clean(body.turnstileToken, 2048), ip))) return json({ ok: false, code: 'verification' }, 400)

  // Validate.
  const email = clean(f.email, 254).toLowerCase()
  if (!EMAIL.test(email)) return json({ ok: false, code: 'invalid' }, 400)
  const store = kind === 'newsletter' ? '' : normalizeStore(clean(f.store, 300))
  if ((kind === 'check' || kind === 'chatbot') && !URLISH.test(store)) return json({ ok: false, code: 'invalid' }, 400)
  if (store && !URLISH.test(store)) return json({ ok: false, code: 'invalid' }, 400)
  const name = oneLine(clean(f.name, 120))
  const message = clean(f.message, 2000)
  if (kind === 'contact' && (!name || !message)) return json({ ok: false, code: 'invalid' }, 400)
  const platform = [...platformNames, 'Other'].includes(clean(f.platform, 60)) ? clean(f.platform, 60) : ''
  const size = SIZES.includes(clean(f.size, 40)) ? clean(f.size, 40) : ''
  const checkIndex = checkSlugs.indexOf(clean(f.check, 60))
  if (kind === 'check' && checkIndex < 0) return json({ ok: false, code: 'invalid' }, 400)
  const token = (key: string) => clean(f[key], 64).replace(/[^\w.-]/g, '')
  const company = oneLine(clean(f.co, 80))

  const checkName = checkIndex >= 0 ? checks[checkIndex][0] : ''
  const subject = { check: `New ${checkName} request — ${store}`, contact: `Walkthrough request — ${name}`, newsletter: 'New Data Health Brief signup', chatbot: `Fitment chatbot request — ${store}` }[kind]
  const lines = [
    `Type: ${kind}${checkName ? ` (${checkName})` : ''}`,
    name && `Name: ${name}`,
    `Email: ${email}`,
    store && `Store: ${store}`,
    platform && `Platform: ${platform}`,
    size && `Catalog size: ${size}`,
    company && `Company (campaign): ${company}`,
    (token('src') || token('cmp')) && `Campaign: src=${token('src') || '—'} cmp=${token('cmp') || '—'}`,
    message && `\nMessage:\n${message}`,
    `\nSubmitted: ${new Date().toISOString()}`,
  ].filter(Boolean).join('\n')

  const ack = {
    check: `Thanks for requesting the eDatix ${checkName} for ${store}.\n\nOur team has your request and will review your storefront. Your scored report will be sent to this email address. If you need to add anything, just reply to this email.\n\n— eDatix Team\nhttps://edatix.com`,
    contact: `Thanks for getting in touch with eDatix.\n\nWe’ve received your message and will reply to this email address during US business hours (Mon–Fri).\n\n— eDatix Team\nhttps://edatix.com`,
    chatbot: `Thanks for your interest in the eDatix fitment chatbot for ${store}.\n\nWe’ve received your request and will be in touch at this email address to discuss setup for your store.\n\n— eDatix Team\nhttps://edatix.com`,
    newsletter: `Thanks for subscribing to The Data Health Brief from eDatix.\n\nYou’ll get one practical catalog fix every two weeks. To unsubscribe at any time, reply to this email with “unsubscribe”.\n\n— eDatix Team\nhttps://edatix.com`,
  }[kind]

  try {
    const from = process.env.INTAKE_FROM_EMAIL!
    await resend('/emails', { from, to: process.env.INTAKE_TO_EMAIL!.split(',').map(s => s.trim()), reply_to: email, subject, text: lines })
    if (kind === 'newsletter' && process.env.RESEND_AUDIENCE_ID) {
      await resend(`/audiences/${encodeURIComponent(process.env.RESEND_AUDIENCE_ID)}/contacts`, { email, unsubscribed: false }).catch(error => console.error('[intake] audience', error))
    }
    await resend('/emails', { from, to: [email], reply_to: process.env.INTAKE_TO_EMAIL!.split(',')[0].trim(), subject: { check: `We’ve received your ${checkName} request`, contact: 'We’ve received your message', newsletter: 'You’re subscribed to The Data Health Brief', chatbot: 'We’ve received your fitment chatbot request' }[kind], text: ack }).catch(error => console.error('[intake] ack', error))
    return json({ ok: true })
  } catch (error) {
    console.error('[intake] delivery failed', error)
    return json({ ok: false, code: 'error' }, 502)
  }
}

export function GET() {
  return json({ ok: false }, 405)
}
