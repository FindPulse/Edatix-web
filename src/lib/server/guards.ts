import 'server-only'

/** Shared request checks for every form endpoint. */
export const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/
export const URLISH = /^https?:\/\/[^\s/]+\.[^\s/]+(\/\S*)?$/i
export const SIZES = ['Under 500', '500–1,999', '2,000–9,999', '10,000+']
const MIN_MS = 2500, WINDOW_MS = 10 * 60 * 1000

// Best-effort per-instance rate limit (serverless instances don't share memory; Turnstile covers the rest).
const hits = new Map<string, number[]>()
export function rateLimited(key: string, max = 5) {
  const now = Date.now(); const recent = (hits.get(key) ?? []).filter(t => now - t < WINDOW_MS)
  recent.push(now); if (hits.size > 5000) hits.clear(); hits.set(key, recent)
  return recent.length > max
}
export const json = (body: object, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
export const clean = (value: unknown, max: number) => typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : ''
export const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ')
export const tokenOf = (value: unknown) => clean(value, 64).replace(/[^\w.-]/g, '')
export const clientIp = (request: Request) => (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin'), host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try { return Boolean(origin && host && new URL(origin).host === host) } catch { return false }
}
/** Hidden field filled in, or sent implausibly fast. */
export const looksAutomated = (honeypot: unknown, startedAt: unknown) => { const elapsed = Date.now() - Number(startedAt ?? 0); return Boolean(clean(honeypot, 200)) || !Number.isFinite(elapsed) || elapsed < MIN_MS }
export async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: token, remoteip: ip }) }).then(r => r.json()).catch(() => ({ success: false })) as { success?: boolean }
  return Boolean(result.success)
}
