import { deliver, DELIVERY_READY, EMAIL_READY, resend } from '@/lib/server/deliver'
import { clean, clientIp, EMAIL, json, looksAutomated, oneLine, rateLimited, sameOrigin, SIZES, tokenOf, URLISH, verifyTurnstile } from '@/lib/server/guards'
import { normalizeStore, platformNames } from '@/lib/site'

/**
 * Form intake for contact, newsletter and fitment chatbot requests. Checks run through /api/check instead.
 *
 * Spam protection: same-origin check, size limit, honeypot field, minimum time on form, per-IP rate limit, strict
 * field validation, and Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set.
 * Delivery: every request is kept in private storage, then announced (see lib/server/deliver.ts). Messages are plain
 * text, so submitted values can't inject HTML.
 */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Kind = 'contact' | 'newsletter' | 'chatbot'
const KINDS: Kind[] = ['contact', 'newsletter', 'chatbot']

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, code: 'invalid' }, 403)
  if (Number(request.headers.get('content-length') ?? 0) > 16_000) return json({ ok: false, code: 'invalid' }, 413)

  const body = await request.json().catch(() => null) as { kind?: string; fields?: Record<string, unknown>; startedAt?: number; turnstileToken?: string } | null
  if (!body || !KINDS.includes(body.kind as Kind) || typeof body.fields !== 'object' || !body.fields) return json({ ok: false, code: 'invalid' }, 400)
  const kind = body.kind as Kind
  const f = body.fields

  // Honeypot filled or submitted implausibly fast: pretend success so bots learn nothing.
  if (looksAutomated(f.company_website, body.startedAt)) return json({ ok: true })

  const ip = clientIp(request)
  if (rateLimited(`${ip}:${kind}`)) return json({ ok: false, code: 'rate_limited' }, 429)

  if (!DELIVERY_READY) return json({ ok: false, code: 'not_configured' }, 503)
  if (!(await verifyTurnstile(clean(body.turnstileToken, 2048), ip))) return json({ ok: false, code: 'verification' }, 400)

  // Validate.
  const email = clean(f.email, 254).toLowerCase()
  if (!EMAIL.test(email)) return json({ ok: false, code: 'invalid' }, 400)
  const store = kind === 'newsletter' ? '' : normalizeStore(clean(f.store, 300))
  if (kind === 'chatbot' && !URLISH.test(store)) return json({ ok: false, code: 'invalid' }, 400)
  if (store && !URLISH.test(store)) return json({ ok: false, code: 'invalid' }, 400)
  const name = oneLine(clean(f.name, 120))
  const message = clean(f.message, 2000)
  if (kind === 'contact' && (!name || !message)) return json({ ok: false, code: 'invalid' }, 400)
  const platform = [...platformNames, 'Other'].includes(clean(f.platform, 60)) ? clean(f.platform, 60) : ''
  const size = SIZES.includes(clean(f.size, 40)) ? clean(f.size, 40) : ''
  const token = (key: string) => tokenOf(f[key])
  const company = oneLine(clean(f.co, 80))

  const subject = { contact: `Walkthrough request — ${name}`, newsletter: 'New Data Health Brief signup', chatbot: `Fitment chatbot request — ${store}` }[kind]
  const lines = [
    `Type: ${kind}`,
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
    contact: `Thanks for getting in touch with eDatix.\n\nWe’ve received your message and will reply to this email address during US business hours (Mon–Fri).\n\n— eDatix Team\nhttps://edatix.com`,
    chatbot: `Thanks for your interest in the eDatix fitment chatbot for ${store}.\n\nWe’ve received your request and will be in touch at this email address to discuss setup for your store.\n\n— eDatix Team\nhttps://edatix.com`,
    newsletter: `Thanks for subscribing to The Data Health Brief from eDatix.\n\nYou’ll get one practical catalog fix every two weeks. To unsubscribe at any time, reply to this email with “unsubscribe”.\n\n— eDatix Team\nhttps://edatix.com`,
  }[kind]

  try {
    await deliver({ kind, email, subject, text: lines, data: { name, store, platform, size, message, src: token('src'), cmp: token('cmp') }, ack: { subject: { contact: 'We’ve received your message', newsletter: 'You’re subscribed to The Data Health Brief', chatbot: 'We’ve received your fitment chatbot request' }[kind], text: ack } })
    if (kind === 'newsletter' && EMAIL_READY && process.env.RESEND_AUDIENCE_ID) await resend(`/audiences/${encodeURIComponent(process.env.RESEND_AUDIENCE_ID)}/contacts`, { email, unsubscribed: false }).catch(error => console.error('[intake] audience', error))
    return json({ ok: true })
  } catch (error) {
    console.error('[intake] delivery failed', error)
    return json({ ok: false, code: 'error' }, 502)
  }
}

export function GET() {
  return json({ ok: false }, 405)
}
