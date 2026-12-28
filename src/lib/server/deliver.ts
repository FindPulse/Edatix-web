import 'server-only'
import { randomUUID } from 'node:crypto'
import { saveJson, STORAGE_READY } from './store'

export const EMAIL_READY = Boolean(process.env.RESEND_API_KEY && process.env.INTAKE_TO_EMAIL && process.env.INTAKE_FROM_EMAIL)
export const DELIVERY_READY = EMAIL_READY || STORAGE_READY || process.env.NODE_ENV === 'development'
export type Request = { kind: string; subject: string; email: string; text: string; data: Record<string, unknown>; ack?: { subject: string; text: string } }

export async function resend(path: string, payload: object) {
  const response = await fetch(`${process.env.RESEND_API_BASE ?? 'https://api.resend.com'}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error(`Resend ${path} ${response.status}: ${(await response.text()).slice(0, 300)}`)
}
/**
 * Keep and announce one request. It is saved first, so nothing is lost if an alert fails. Alerts go out by email
 * when Resend is set up, and to LEAD_WEBHOOK_URL (for example a Zapier hook) when that is set.
 */
export async function deliver(r: Request) {
  const at = new Date().toISOString(); let kept = false
  if (STORAGE_READY || process.env.NODE_ENV === 'development') await saveJson(`leads/${at.slice(0, 10)}/${at.slice(11, 19).replace(/:/g, '')}-${r.kind}-${randomUUID().slice(0, 8)}.json`, { at, kind: r.kind, email: r.email, subject: r.subject, ...r.data, text: r.text }).then(() => { kept = true }, error => console.error('[deliver] storage', error))
  const from = process.env.INTAKE_FROM_EMAIL!, to = (process.env.INTAKE_TO_EMAIL ?? '').split(',').map(s => s.trim()).filter(Boolean)
  const jobs: Promise<unknown>[] = []
  if (EMAIL_READY) jobs.push(resend('/emails', { from, to, reply_to: r.email, subject: r.subject, text: r.text }).then(() => { kept = true }))
  if (EMAIL_READY && r.ack) jobs.push(resend('/emails', { from, to: [r.email], reply_to: to[0], subject: r.ack.subject, text: r.ack.text }))
  const hook = process.env.LEAD_WEBHOOK_URL
  if (hook) jobs.push(fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ at, kind: r.kind, email: r.email, subject: r.subject, text: r.text }), signal: AbortSignal.timeout(8_000) }).then(x => { if (!x.ok) throw new Error(`Webhook ${x.status}`); kept = true }))
  for (const x of await Promise.allSettled(jobs)) if (x.status === 'rejected') console.error('[deliver] alert', x.reason)
  if (!kept) throw new Error('Request could not be saved or sent')
}
