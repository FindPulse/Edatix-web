import 'server-only'
import { randomBytes } from 'node:crypto'
import { readCsv } from './csv'
import { loadRecalls } from './recalls'
import { readStore, type Progress } from './read-store'
import { runTool } from './score'
import type { Catalog, Focus, Industry, Report } from './types'

export type CheckInput = { tool: number; store: string; industry: Industry; focus: Focus; google: boolean; csv?: string }
export const hostOf = (store: string) => new URL(store).hostname.replace(/^www\./, '').toLowerCase()
const guess = (c: Catalog): Industry => {
  const t = c.products.slice(0, 200).map(p => `${p.title} ${p.category} ${p.tags.slice(0, 5).join(' ')}`).join(' ').toLowerCase(); const n = (re: RegExp) => t.match(re)?.length ?? 0
  const best = ([['tires', n(/\b(tires?|wheels?|rims?)\b/g)], ['auto', n(/\b(brake|bumper|headlights?|exhaust|suspension|oem|grille)\b/g)], ['supplements', n(/\b(capsules?|vitamins?|protein|gummies|supplements?|collagen)\b/g)], ['apparel', n(/\b(shirts?|tee|dress(es)?|hoodies?|pants|jackets?|leggings|shorts|sweaters?|jeans|bra)\b/g)], ['furniture', n(/\b(sofas?|tables?|chairs?|beds?|dressers?|desks?|cabinets?|ottomans?)\b/g)]] as [Industry, number][]).sort((a, b) => b[1] - a[1])[0]
  return best[1] >= Math.min(20, c.products.length / 3) ? best[0] : 'other'
}
/** Read the store or file, run one tool, and build the report. `budget` keeps the whole run inside the function limit. */
export async function runCheck(input: CheckInput, progress: Progress, budget = 225_000): Promise<Report> {
  const until = Date.now() + budget
  let catalog: Catalog, pagesRead = 0, pagesWanted = 0
  if (input.csv) { progress('products'); catalog = readCsv(input.csv) }
  else ({ catalog, pagesRead, pagesWanted } = await readStore(input.store, { pages: [1, 2, 3, 4].includes(input.tool), barcodes: input.tool === 0, images: input.tool === 0 }, until, progress))
  // Gift cards, shipping protection and similar items are not products a rule or a filter applies to.
  const extra = (p: Catalog['products'][number]) => /\b(e-?)?gift ?cards?\b|gift certificate|shipping (protection|insurance)|package protection|^route\b/i.test(`${p.title} ${p.category ?? ''}`)
  const real = catalog.products.filter(p => !extra(p)); if (real.length) catalog = { ...catalog, products: real, total: catalog.total - (catalog.products.length - real.length) }
  progress('checking')
  const industry = input.industry === 'other' ? guess(catalog) : input.industry
  const recalls = input.tool === 0 ? await loadRecalls(industry) : undefined
  const result = runTool(input.tool, { catalog, products: catalog.products, industry, google: input.google, recalls })
  return { id: randomBytes(16).toString('hex'), tool: input.tool, store: input.store, host: hostOf(input.store), platform: catalog.platform, source: catalog.source, industry, focus: input.focus, google: input.google, createdAt: new Date().toISOString(), productsChecked: catalog.products.length, productsTotal: catalog.total, totalIsMinimum: Boolean(catalog.totalIsMinimum), pagesRead, pagesWanted, ...result }
}
