import 'server-only'
import { readJson, saveJson } from '@/lib/server/store'
import { stripHtml } from './text'
import type { Industry, Recall } from './types'

const YEARS = 6
const since = () => new Date(Date.now() - YEARS * 365 * 864e5).toISOString().slice(0, 10)
async function nhtsa(industry: Industry): Promise<Recall[]> {
  const types = industry === 'tires' ? ['Tire', 'Equipment'] : ['Equipment', 'Tire']
  const lists = await Promise.all(types.map(async type => {
    const q = new URLSearchParams({ recall_type: type, $where: `report_received_date >= '${since()}T00:00:00'`, $limit: '5000', $order: 'report_received_date DESC' })
    const r = await fetch(`https://data.transportation.gov/resource/6axg-epim.json?${q}`, { signal: AbortSignal.timeout(20_000), cache: 'no-store' }); if (!r.ok) throw new Error(`NHTSA ${r.status}`)
    return await r.json() as Record<string, string | { url?: string }>[]
  }))
  return lists.flat().map(x => ({ id: String(x.nhtsa_id ?? ''), date: String(x.report_received_date ?? ''), title: `${x.manufacturer ?? ''}: ${x.subject ?? ''}`, text: `${x.defect_summary ?? x.recall_description ?? ''}`.slice(0, 1200), url: typeof x.recall_link === 'object' && x.recall_link.url || `https://www.nhtsa.gov/recalls?nhtsaId=${x.nhtsa_id}`, source: 'NHTSA' as const })).filter(r => r.id)
}
type Cpsc = { RecallNumber: string; RecallDate: string; Title: string; Description: string; URL: string; Products?: { Name?: string; Model?: string }[]; Manufacturers?: { Name?: string }[]; Importers?: { Name?: string }[]; Distributors?: { Name?: string }[] }
async function cpsc(): Promise<Recall[]> {
  const r = await fetch(`https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=${since()}`, { signal: AbortSignal.timeout(30_000), cache: 'no-store' }); if (!r.ok) throw new Error(`CPSC ${r.status}`)
  return (await r.json() as Cpsc[]).map(x => ({ id: x.RecallNumber, date: x.RecallDate, title: x.Title, text: stripHtml([x.Description, ...(x.Products ?? []).map(p => `${p.Name ?? ''} ${p.Model ?? ''}`), ...[...(x.Manufacturers ?? []), ...(x.Importers ?? []), ...(x.Distributors ?? [])].map(m => m.Name ?? '')].join(' ')).slice(0, 1200), url: x.URL, source: 'CPSC' as const }))
}
/** Official recall records, refreshed once a day. Undefined means "not available", never "no recalls". */
export async function loadRecalls(industry: Industry): Promise<Recall[] | undefined> {
  const cars = industry === 'tires' || industry === 'auto'; const path = `recalls/${cars ? 'nhtsa' : 'cpsc'}.json`; const today = new Date().toISOString().slice(0, 10)
  const saved = await readJson<{ day: string; recalls: Recall[] }>(path).catch(() => undefined)
  if (saved?.day === today) return saved.recalls
  try { const recalls = cars ? await nhtsa(industry) : await cpsc(); if (!recalls.length) throw new Error('empty'); await saveJson(path, { day: today, recalls }).catch(() => {}); return recalls }
  catch (error) { console.error('[recalls]', error); return saved && Date.now() - Date.parse(saved.day) < 7 * 864e5 ? saved.recalls : undefined }
}
