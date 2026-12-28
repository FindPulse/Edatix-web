import { describe, expect, it } from 'vitest'
import { RULES } from '@/lib/checks/rules'
import { runTool } from '@/lib/checks/score'
import { TOOL_RULES } from '@/lib/checks/tools'
import type { Context, Industry, Page, Product, Variant } from '@/lib/checks/types'

let n = 0
const v = (x: Partial<Variant> = {}): Variant => ({ id: `v${++n}`, sku: `SKU-${n}`, options: [], price: 49.99, compareAt: null, available: true, barcode: '036000291452', ...x })
const page = (x: Partial<Page> = {}): Page => ({ title: `Page ${++n}`, description: 'About it.', canonical: '', text: 'Plain text.', productMarkup: 'ok', offers: [{ price: 49.99, currency: 'USD', availability: 'InStock' }], images: 2, imagesWithoutAlt: 0, ...x })
const p = (x: Partial<Product> = {}): Product => { const id = `p${++n}`; const url = `https://shop.test/products/${id}`; return { id, title: `Acme Item ${id}`, url, description: 'A long enough description of this item with its size, its material, its use and everything that is included in the box.', brand: 'Acme', category: 'Things', tags: [], images: [{ src: `https://cdn.test/${id}.jpg`, width: 900, height: 900, alt: 'Item', broken: false }], optionNames: [], variants: [v()], published: true, ...x, page: x.page && { ...x.page, canonical: x.page.canonical || url } } }
const many = (k: number, f: (i: number) => Partial<Product>) => Array.from({ length: k }, (_, i) => p(f(i)))
const run = (code: string, products: Product[], x: Partial<Context> & { platform?: string; source?: 'link' | 'csv'; categories?: never[] | { name: string; count: number }[]; orphans?: { sku: string; parent: string }[]; industry?: Industry } = {}) => {
  const r = RULES.find(r => r.code === code)!.run({ catalog: { platform: x.platform ?? 'Shopify', source: x.source ?? 'link', products, total: products.length, categories: x.categories, orphans: x.orphans }, products, industry: x.industry ?? 'other', google: true, recalls: x.recalls })
  return 'skipped' in r ? 'skipped' : r.findings.length
}
const opt = (name: string, values: string[], extra: Partial<Variant> = {}): Partial<Product> => ({ optionNames: [name], variants: values.map(o => v({ options: [o], ...extra })) })
const ten = (one: Partial<Product>) => [...many(9, () => ({})), p(one)]

/** code → [products that must fail, products that must pass, extra context] */
const cases: Record<string, [Product[], Product[], Parameters<typeof run>[2]?, Parameters<typeof run>[2]?]> = {
  'CAT-01': [[p({ title: ' ' })], [p()]], 'CAT-02': [[p({ description: '' })], [p()]],
  'CAT-04': [[p({ brand: 'Michelin' }), p({ brand: 'Michelin' }), p({ brand: 'MICHELIN' })], [p({ brand: 'Michelin' }), p({ brand: 'Toyo' })]],
  'CAT-07': [[p()], [p()], { categories: [{ name: 'Sale', count: 0 }] }, { categories: [{ name: 'Sale', count: 3 }] }],
  'CAT-08': [[p({ variants: [v({ sku: 'A1' })] }), p({ variants: [v({ sku: 'a1' })] })], [p(), p()]],
  'CAT-12': [[...ten({ title: 'Nice Thing' }), p({ brand: 'Zed', title: 'Zed Thing' })], ten({ title: 'Nice Thing' })],
  'CAT-13': [[p({ title: 'Acme Red Lamp' }), p({ title: 'Red Lamp Acme' })], [p(), p()]],
  'SEO-08': [[p({ description: 'Good.' })], [p()]], 'MED-01': [[p({ images: [] })], [p()]],
  'MED-02': [[p({ images: [{ src: 'x', broken: true }] })], [p()]], 'MED-03': [[p({ images: [{ src: 'a.jpg?v=1' }] }), p({ images: [{ src: 'a.jpg?v=2' }] })], [p(), p()]],
  'MED-06': [[p({ images: [{ src: 'x', width: 499, height: 800 }] })], [p({ images: [{ src: 'x', width: 500, height: 500 }] })]],
  'CAT-06': [[p({ variants: [v({ barcode: '036000291453' })] })], [p()]],
  'CAT-11': [[p({ brand: 'Toyo', title: 'Toyo Open Country 33x12.5R20' })], [p({ brand: 'Toyo', title: 'Toyo Proxes Sport 245/40R18' })], { recalls: [{ id: '24T001', date: '2024-02-01', title: 'Toyo Tire: Open Country tread', text: 'Toyo Open Country R/T', url: 'https://x.test', source: 'NHTSA' }] }, { recalls: [{ id: '24T001', date: '2024-02-01', title: 'Toyo Tire: Open Country tread', text: 'Toyo Open Country R/T', url: 'https://x.test', source: 'NHTSA' }] }],
  'PRC-01': [[p({ variants: [v({ price: null })] })], [p()]], 'PRC-05': [[p({ variants: [v({ price: 0 })] })], [p()]],
  'PRC-03': [ten({ currency: 'EUR' }).map((x, i) => i < 9 ? { ...x, currency: 'USD' } : x), many(3, () => ({ currency: 'USD' }))],
  'PRC-04': [[p({ variants: [v({ price: 50, compareAt: 40 })] })], [p({ variants: [v({ price: 50, compareAt: 60 })] })]],
  'PRC-06': [ten({ variants: [v({ price: 12.37 })] }), ten({})], 'PRC-07': [ten({ variants: [v({ price: 4999.99 })] }), ten({ variants: [v({ price: 89.99 })] })],
  'PRC-08': [[p({ variants: [v({ cost: 48 })] })], [p({ variants: [v({ cost: 20 })] })]], 'PRC-09': [[p({ variants: [v({ map: 60 })] })], [p({ variants: [v({ map: 49.99 })] })]],
  'PRC-10': [[p({ page: page({ offers: [{ price: 39.99, currency: 'USD' }] }) })], [p({ page: page() })]],
  'PRC-11': [[p({ variants: [v({ compareAt: 99 })] })], [p()]],
  'ATR-02': [[p(opt('Size', ['S', '']))], [p(opt('Size', ['S', 'M']))]],
  'ATR-04': [[p(opt('Length', ['20 in', '24 in', '30 inch']))], [p(opt('Length', ['20 in', '24 in']))]],
  'ATR-05': [[p()], [p()], { orphans: [{ sku: 'X', parent: 'gone' }] }, { orphans: [] }],
  'ATR-06': [[p(opt('Size', ['S', 's']))], [p(opt('Size', ['S', 'M']))]],
  'ATR-07': [[p({ optionNames: ['Color'], variants: [v({ options: ['Red'], image: 'r.jpg' }), v({ options: ['Blue'], image: null })] })], [p({ optionNames: ['Color'], variants: [v({ options: ['Red'], image: 'r.jpg' }), v({ options: ['Blue'], image: 'b.jpg' })] })]],
  'ATR-08': [many(6, i => ({ attributes: { material: i ? 'Oak' : '' } })), many(6, () => ({ attributes: { material: 'Oak' } })), { source: 'csv' }, { source: 'csv' }],
  'ATR-09': [[p(opt('Size', ['S', 'XL'])), p(opt('Size', ['Small', 'X-Large']))], [p(opt('Size', ['S', 'XL'])), p(opt('Size', ['XL', 'XXS']))]],
  'ATR-10': [[p(opt('Color', ['Gray'])), p(opt('Color', ['Gray'])), p(opt('Color', ['grey']))], [p(opt('Color', ['Gray', 'Navy Blue'])), p(opt('Color', ['Blue']))]],
  'ATR-01': [[p({ title: 'Toyo Proxes', category: 'Tires' })], [p({ title: 'Toyo Proxes 245/40R18 97Y', category: 'Tires' })], { industry: 'tires' }, { industry: 'tires' }],
  'ATR-11': [[p()], [p({ description: 'Soft tee. Imported.' })], { industry: 'apparel' }, { industry: 'apparel' }],
  'SEO-01': [[p({ page: page({ title: '' }) })], [p({ page: page() })]], 'SEO-09': [[p({ page: page({ title: 'Shop' }) }), p({ page: page({ title: 'Shop' }) })], [p({ page: page() }), p({ page: page() })]],
  'SEO-02': [[p({ page: page({ description: '' }) })], [p({ page: page() })]], 'SEO-04': [[p({ page: page({ canonical: 'https://shop.test/' }) })], [p({ page: page() })]],
  'SEO-06': [[p({ page: page({ productMarkup: 'missing' }) })], [p({ page: page() })]], 'SEO-03': [[p({ images: [{ src: 'x', alt: '' }] })], [p()]],
  'SEO-07': [[p({ page: page({ offers: [{ price: 1 }] }) })], [p({ page: page() })]],
  'SEO-11': [[p({ page: page() })], [p({ page: page({ hasProp65: true }) })], { industry: 'tires' }, { industry: 'tires' }],
  'SEO-12': [[p({ page: page({ text: 'This formula cures diabetes fast.' }) })], [p({ page: page({ text: 'This product is not intended to diagnose, treat, cure, or prevent any disease.' }) })], { industry: 'supplements' }, { industry: 'supplements' }],
  'INV-01': [[p(), p({ variants: [v({ available: undefined })] })], [p()]], 'INV-04': [[p({ variants: [v({ available: false }), v({ available: false })] })], [p({ variants: [v({ available: false }), v()] })]],
  'INV-09': [[p({ variants: [v({ available: false })] })], [p()]], 'INV-10': [[p({ published: false, variants: [v({ quantity: 5 })] })], [p({ variants: [v({ quantity: 5 })] })]],
  'INV-05': [[p({ page: page({ text: 'Backorder' }) }), p({ page: page({ text: 'Backorder' }) }), p({ page: page({ text: 'Back-order' }) })], [p({ page: page({ text: 'Backorder' }) })]],
  'INV-03': [[p({ page: page({ offers: [{ price: 1, availability: 'OutOfStock' }] }) })], [p({ page: page() })]],
  'INV-11': [[p({ page: page({ text: 'Available on backorder.' }) })], [p({ page: page({ text: 'On backorder. Ships in 2-3 weeks.' }) })]],
}
describe('rules', () => {
  it('lists 52 checks across the five tools, all of them defined', () => { const all = TOOL_RULES.flat(); expect(all).toHaveLength(52); for (const c of all) expect(RULES.some(r => r.code === c), c).toBe(true) })
  for (const r of RULES.filter(r => r.code !== 'INV-07')) {
    it(`${r.code} finds the problem`, () => { const c = cases[r.code]; expect(c, 'has a case').toBeDefined(); expect(run(r.code, c[0], c[2])).toBeGreaterThan(0) })
    it(`${r.code} passes clean products`, () => { const c = cases[r.code]; expect(run(r.code, c[1], c[3] ?? c[2])).toBe(0) })
  }
  it('does not ask a T-shirt or a sensor in a tire store for a bolt pattern', () => { for (const title of ['Tire Shop T-Shirt', 'TPMS Sensor', 'Speed Shop Hat']) expect(run('ATR-01', [p({ title, category: '' })], { industry: 'tires' }), title).toBe('skipped') })
  it('says “not assessed” instead of “passed” when information is missing', () => { const blind = [p({ images: undefined, brand: undefined, description: undefined, variants: [v({ sku: undefined, barcode: undefined, compareAt: undefined, available: undefined })] })]; for (const c of ['CAT-02', 'CAT-04', 'CAT-06', 'CAT-08', 'MED-01', 'MED-02', 'MED-06', 'PRC-04', 'PRC-11', 'SEO-01', 'INV-01', 'INV-03', 'INV-09']) expect(run(c, blind), c).toBe('skipped') })
})
describe('scoring', () => {
  const ctx = (products: Product[], google = true): Context => ({ catalog: { platform: 'Shopify', source: 'link', products, total: products.length, categories: [{ name: 'A', count: 1 }] }, products, industry: 'other', google })
  it('gives a clean catalog 100 and a messy one less', () => { expect(runTool(0, ctx(many(10, () => ({})))).score).toBe(100); expect(runTool(0, ctx(many(10, () => ({ description: '' })))).score!).toBeLessThan(90) })
  it('never lets a rule-only problem change the score', () => { const r = runTool(0, ctx(many(10, () => ({ variants: [v({ barcode: '123' })] })))); expect(r.score).toBe(100); expect(r.atRisk).toBe(10); expect(r.blockers).toBe(10) })
  it('drops Google-only risks when the store does not list on Google', () => { const r = runTool(0, ctx(many(10, () => ({ variants: [v({ barcode: '123' })] })), false)); expect(r.atRisk).toBe(0) })
  it('gives no grade when too few checks ran', () => { expect(runTool(3, ctx(many(3, () => ({})))).score).toBeNull() })
})
