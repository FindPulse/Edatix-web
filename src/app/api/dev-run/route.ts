import { after } from 'next/server'
import { runCheck } from '@/lib/checks/run'
import type { Industry, Report } from '@/lib/checks/types'
import { readJson, saveJson } from '@/lib/server/store'
export const dynamic = 'force-dynamic'
export const maxDuration = 300
export async function GET(request: Request) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('', { status: 404 })
  const q = new URL(request.url).searchParams; const jobs = (q.get('jobs') ?? '').split('|').map(j => j.split(','))
  if (q.get('run')) { after(() => Promise.all(jobs.map(async ([store, tool, industry]) => { const t = Date.now(); const key = `dev/${store}-${tool}.json`; try { const r = await runCheck({ tool: Number(tool), store: `https://${store}`, industry: industry as Industry, focus: 'both', google: true }, () => {}); await saveJson(key, { s: (Date.now() - t) / 1000, r }) } catch (e) { await saveJson(key, { s: (Date.now() - t) / 1000, error: String(e) }) } }))); return Response.json({ started: jobs.length }) }
  const see = q.get('see'); if (see) { const { safeFetch } = await import('@/lib/server/safe-fetch'); return Response.json(await Promise.all(see.split('|').map(async u => { try { const r = await safeFetch(u, { maxBytes: 400000 }); return { u, to: r.url, status: r.status, type: r.headers['content-type'], size: r.body.length, ld: (r.text.match(/ld\+json/g) ?? []).length, start: r.text.replace(/\s+/g, ' ').slice(0, Number(q.get('c') ?? 300)) } } catch (e) { return { u, error: String(e) } } }))) }
  const n = Number(q.get('n') ?? 3); const out = await Promise.all(jobs.map(async ([store, tool]) => { const x = await readJson<{ s: number; error?: string; r?: Report }>(`dev/${store}-${tool}.json`); const r = x?.r; return { store, tool, s: x?.s, error: x?.error, ...(r ? { platform: r.platform, industry: r.industry, n: `${r.productsChecked}/${r.productsTotal}${r.totalIsMinimum ? '+' : ''}`, pages: `${r.pagesRead}/${r.pagesWanted}`, score: r.score, risk: `${r.atRisk} (${r.blockers})`, rules: r.rules.map(k => k.skipped ? `${k.code} – ${k.skipped}` : `${k.code} ${k.failed}/${k.checked}${k.findings.slice(0, n).map(f => `\n   ${f.product.slice(0, 50)} | ${f.saw.slice(0, 170)} | ${f.fix.slice(0, 90)}`).join('')}`) } : {}) } }))
  return new Response(out.map(o => `### ${o.store} tool ${o.tool} ${JSON.stringify({ ...o, rules: undefined, store: undefined, tool: undefined })}\n${(o as { rules?: string[] }).rules?.join('\n') ?? ''}`).join('\n\n'))
}
