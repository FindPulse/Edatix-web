import { get, list } from '@vercel/blob'
import { safeFetch } from '@/lib/server/safe-fetch'
export const dynamic = 'force-dynamic'
export const maxDuration = 120
export const preferredRegion = 'iad1'
export async function GET(request: Request) {
  if (process.env.VERCEL_ENV !== 'preview') return new Response('', { status: 404 })
  const q = new URL(request.url).searchParams, see = q.get('see')
  if (see) return Response.json({ region: process.env.VERCEL_REGION, r: await Promise.all(see.split('|').map(async u => { try { const r = await safeFetch(u, { maxBytes: 300000 }); return { u, to: r.url, status: r.status, server: r.headers.server, mitigated: r.headers['cf-mitigated'], retry: r.headers['retry-after'], title: r.text.match(/<title[^>]*>([^<]*)/i)?.[1]?.slice(0, 80), size: r.body.length } } catch (e) { return { u, error: String(e) } } })) })
  // Store address and reason only. No contact details.
  const { blobs } = await list({ prefix: `leads/${q.get('day')}/`, limit: 200 }); const out = []
  for (const b of blobs.filter(b => /check-failed|-check-|repeat/.test(b.pathname))) { const f = await get(b.pathname, { access: 'private', useCache: false }); if (f?.statusCode === 200) { const d = await new Response(f.stream).json() as Record<string, unknown>; out.push({ at: d.at, kind: d.kind, store: d.store, reason: d.reason, check: d.check }) } }
  return Response.json(out)
}
