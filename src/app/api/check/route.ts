import { after } from 'next/server'
import { CsvError } from '@/lib/checks/csv'
import { ReadError } from '@/lib/checks/read-store'
import { hostOf, runCheck } from '@/lib/checks/run'
import type { Focus, Industry, Report } from '@/lib/checks/types'
import { deliver, DELIVERY_READY } from '@/lib/server/deliver'
import { clean, clientIp, EMAIL, json, looksAutomated, oneLine, rateLimited, sameOrigin, SIZES, tokenOf, URLISH, verifyTurnstile } from '@/lib/server/guards'
import { checkUrl } from '@/lib/server/safe-fetch'
import { deleteOldReports, readJson, saveJson } from '@/lib/server/store'
import { checks, checkSlugs, normalizeStore, platformNames, SITE_URL } from '@/lib/site'

/**
 * Runs a free check and streams progress as one JSON object per line, ending with { type: 'done', id } or
 * { type: 'error', code }. The work also finishes, and the lead is kept, if the visitor closes the page.
 */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 300

const INDUSTRIES: Industry[] = ['tires', 'auto', 'supplements', 'apparel', 'furniture', 'other']
type Used = { id: string; email: string; source: 'link' | 'csv'; at: string }
const running = new Set<string>()

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, code: 'invalid' }, 403)
  if (Number(request.headers.get('content-length') ?? 0) > 4_200_000) return json({ ok: false, code: 'csv_size' }, 413)
  const body = await request.json().catch(() => null) as { fields?: Record<string, unknown>; csv?: unknown; startedAt?: number; turnstileToken?: string } | null
  const f = body?.fields; if (!body || typeof f !== 'object' || !f) return json({ ok: false, code: 'invalid' }, 400)
  if (looksAutomated(f.company_website, body.startedAt)) return json({ ok: false, code: 'verification' }, 400)
  const ip = clientIp(request)
  if (rateLimited(`${ip}:check`, 6)) return json({ ok: false, code: 'rate_limited' }, 429)
  if (!DELIVERY_READY) return json({ ok: false, code: 'not_configured' }, 503)
  if (!(await verifyTurnstile(clean(body.turnstileToken, 2048), ip))) return json({ ok: false, code: 'verification' }, 400)

  const email = clean(f.email, 254).toLowerCase(), store = normalizeStore(clean(f.store, 300)), tool = checkSlugs.indexOf(clean(f.check, 60))
  if (!EMAIL.test(email) || !URLISH.test(store) || tool < 0) return json({ ok: false, code: 'invalid' }, 400)
  let host: string
  try { checkUrl(store); host = hostOf(store) } catch { return json({ ok: false, code: 'invalid' }, 400) }
  const industry = INDUSTRIES.includes(f.industry as Industry) ? f.industry as Industry : 'other'
  const focus: Focus = f.focus === 'data' || f.focus === 'rules' ? f.focus : 'both'
  const google = f.google !== 'no'; const csv = typeof body.csv === 'string' && body.csv.trim() ? body.csv : undefined
  const platform = [...platformNames, 'Other'].includes(clean(f.platform, 60)) ? clean(f.platform, 60) : '', size = SIZES.includes(clean(f.size, 40)) ? clean(f.size, 40) : ''
  const details = { store, check: checks[tool][0], industry, focus, google, platform, size, company: oneLine(clean(f.co, 80)), src: tokenOf(f.src), cmp: tokenOf(f.cmp) }

  // One free check per store. The store's own people can always run theirs, even if someone else used it first.
  const usedPath = `stores/${host.replace(/[^a-z0-9.-]/g, '')}.json`
  const used = await readJson<Used>(usedPath).catch(() => undefined)
  const own = (address: string) => { const d = address.split('@')[1]; return d === host || host.endsWith(`.${d}`) }
  if (used && !(own(email) && !own(used.email))) {
    after(() => deliver({ kind: 'repeat', email, subject: `Repeat check request — ${host}`, text: `${email} asked for another check of ${store} (${details.check}).`, data: details }).catch(() => {}))
    // A report made from an uploaded file is private to the person who uploaded it.
    return json({ ok: false, code: 'used', id: used.source === 'link' || used.email === email ? used.id : undefined }, 409)
  }
  if (running.has(host)) return json({ ok: false, code: 'running' }, 409)
  if (running.size >= 4) return json({ ok: false, code: 'busy' }, 503)
  running.add(host)

  const encoder = new TextEncoder(); let controller: ReadableStreamDefaultController<Uint8Array> | undefined
  const send = (event: object) => { try { controller?.enqueue(encoder.encode(`${JSON.stringify(event)}\n`)) } catch { controller = undefined /* the visitor left */ } }
  const stream = new ReadableStream<Uint8Array>({ start(c) { controller = c }, cancel() { controller = undefined } })
  const work = (async () => {
    let last = 0
    try {
      const report = await runCheck({ tool, store, industry, focus, google, csv }, (stage, done, total) => { const now = Date.now(); if (done && done !== total && now - last < 400) return; last = now; send({ type: 'progress', stage, done, total }) })
      await saveJson(`reports/${report.id}.json`, report)
      await saveJson(usedPath, { id: report.id, email, source: report.source, at: report.createdAt } satisfies Used)
      send({ type: 'done', id: report.id })
      await deliver(leadOf(report, email, details))
    } catch (error) {
      const code = error instanceof ReadError || error instanceof CsvError ? error.code : 'error'
      if (code === 'error') console.error('[check]', host, error)
      send({ type: 'error', code })
      await deliver({ kind: 'check-failed', email, subject: `Check could not finish — ${host}`, text: `${email} asked for a ${details.check} of ${store}. It stopped with: ${code}.\nThis store may need a check by hand.`, data: { ...details, reason: code } }).catch(e => console.error('[check] lead', e))
    } finally { running.delete(host); try { controller?.close() } catch { /* already closed */ } }
  })()
  after(async () => { await work; await deleteOldReports().catch(error => console.error('[check] cleanup', error)) })
  return new Response(stream, { headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' } })
}

function leadOf(r: Report, email: string, details: Record<string, unknown>) {
  const link = `${process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : SITE_URL}/free-checks/report/${r.id}/`
  const top = r.rules.filter(x => x.failed).sort((a, b) => b.failed / b.checked - a.failed / a.checked).slice(0, 3).map(x => `${x.name}: ${x.failed} of ${x.checked}`)
  const text = [`${details.check} finished for ${r.store}`, `Email: ${email}`, `Platform: ${r.platform}`, `Industry: ${r.industry}`, `Products: ${r.productsChecked} checked of ${r.productsTotal}${r.totalIsMinimum ? '+' : ''}`, `Consistency Score: ${r.score === null ? 'not graded' : `${r.score} (${r.grade})`}`, `Products at risk: ${r.atRisk}`, `Cares most about: ${r.focus}`, details.src && `Campaign: ${details.src} ${details.cmp ?? ''}`, '', 'Top problems:', ...top.map(t => `- ${t}`), '', `Report: ${link}`].filter(x => x !== undefined && x !== '' || x === '').join('\n')
  return { kind: 'check', email, subject: `New ${details.check} — ${r.host}`, text, data: { ...details, platform: r.platform, industry: r.industry, products: r.productsTotal, score: r.score, grade: r.grade, atRisk: r.atRisk, top, report: link }, ack: { subject: `Your ${details.check} is ready`, text: `Your ${details.check} for ${r.host} is ready:\n${link}\n\nThe link works for 90 days. Reply to this email if you have a question.\n\n— eDatix Team\nhttps://edatix.com` } }
}
export function GET() { return json({ ok: false }, 405) }
