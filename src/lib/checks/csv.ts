import { stripHtml } from './text'
import type { Catalog, Product, Variant } from './types'
import { toPrice } from './page'

export class CsvError extends Error { constructor(public code: 'csv_columns' | 'csv_private' | 'csv_empty') { super(code) } }
export function parseCsv(input: string) {
  const text = input.replace(/^\uFEFF/, ''); const first = text.slice(0, text.search(/\r?\n|$/))
  const sep = [',', ';', '\t'].map(c => [c, first.split(c).length] as const).sort((a, b) => b[1] - a[1])[0][0]
  const rows: string[][] = []; let row: string[] = [], cell = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++ } else quoted = false } else cell += c }
    else if (c === '"' && !cell) quoted = true
    else if (c === sep) { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some(v => v.trim())) rows.push(row); row = [] }
    else cell += c
  }
  row.push(cell); if (row.some(v => v.trim())) rows.push(row)
  return rows
}
/** Header names used by Shopify, WooCommerce, BigCommerce, Magento, Google feeds and marketplace exports. */
const ALIAS: Record<string, string[]> = {
  handle: ['handle', 'url key', 'item group id', 'parent sku', 'parentage sku'], id: ['id', 'product id', 'item id'], parent: ['parent'], kind: ['type', 'product type code', 'item type'],
  title: ['title', 'name', 'product name', 'product title', 'item name'], description: ['body (html)', 'body html', 'description', 'product description', 'long description'], brand: ['vendor', 'brand', 'brands', 'brand name', 'manufacturer'],
  category: ['type ', 'categories', 'category', 'product type', 'product category', 'google product category', 'category tree/paths'], tags: ['tags', 'keywords'], sku: ['variant sku', 'sku', 'product sku', 'product code/sku', 'item sku', 'seller sku', 'offer id'],
  price: ['variant price', 'price', 'sale price', 'your price', 'selling price', 'retail price'], regular: ['regular price', 'compare at price', 'compare-at price', 'variant compare at price', 'list price', 'msrp', 'was price'], barcode: ['variant barcode', 'barcode', 'gtin', 'upc', 'ean', 'product upc/ean', 'gtin, upc, ean, or isbn'], mpn: ['mpn', 'manufacturer part number', 'part number', 'google shopping / mpn', 'manufacturer part number '],
  qty: ['variant inventory qty', 'stock', 'quantity', 'qty', 'inventory', 'current stock level', 'stock quantity', 'on hand'], stock: ['in stock?', 'availability', 'stock status', 'is in stock'], published: ['published', 'status', 'product visible?', 'visibility'],
  image: ['image src', 'image url', 'images', 'image', 'image link', 'base image', 'main image url'], alt: ['image alt text', 'image alt'], variantImage: ['variant image'], url: ['url', 'link', 'product url'], cost: ['cost per item', 'cost', 'unit cost', 'cost price', 'landed cost'], map: ['map', 'map price', 'minimum advertised price'], currency: ['currency'],
}
const PRIVATE = /^(customer|buyer|shipping (name|address|phone)|billing|order (id|number|date|name)|phone|email|first name|last name|card|payment)/i

export function readCsv(text: string, limit = 500): Catalog {
  const rows = parseCsv(text); if (rows.length < 2) throw new CsvError('csv_empty')
  const header = rows[0].map(h => h.trim().toLowerCase().replace(/_/g, ' '))
  if (header.filter(h => PRIVATE.test(h)).length >= 2) throw new CsvError('csv_private')
  const shopify = header.includes('handle') && header.includes('option1 name')
  const at: Record<string, number> = {}
  for (const [field, names] of Object.entries(ALIAS)) for (const n of names) { const i = header.indexOf(n.trim()); if (i >= 0 && !Object.values(at).includes(i)) { at[field] = i; break } }
  if (shopify) { at.category = header.indexOf('type'); delete at.kind }
  if (header.includes('sale price') && header.includes('regular price')) { at.sale = header.indexOf('sale price'); at.price = header.indexOf('regular price'); delete at.regular }
  if (at.title === undefined || (at.sku === undefined && at.handle === undefined)) throw new CsvError('csv_columns')
  const get = (r: string[], f: string) => at[f] === undefined || at[f] < 0 ? undefined : (r[at[f]] ?? '').trim()
  const num = (v?: string) => v === undefined ? undefined : v === '' ? null : toPrice(v) ?? null
  const optionCols = [1, 2, 3].flatMap(n => { const name = [`option${n} name`, `attribute ${n} name`].map(h => header.indexOf(h)).find(i => i >= 0); const value = [`option${n} value`, `attribute ${n} value(s)`].map(h => header.indexOf(h)).find(i => i >= 0); return name !== undefined && value !== undefined ? [{ name, value }] : [] })
  const plainOptions = optionCols.length ? [] : ['color', 'colour', 'size'].map(h => header.indexOf(h)).filter(i => i >= 0)
  const used = new Set([...Object.values(at), ...optionCols.flatMap(o => [o.name, o.value]), ...plainOptions])
  const extra = header.map((h, i) => ({ h, i })).filter(({ h, i }) => h && !used.has(i) && !/^(variant |image|seo|google|attribute |option|published|tax|weight|meta|gift|position|shipping|allow|download|external|swatches|date|low stock|sold|upsells|cross|grouped|purchase|button|length|width|height)/.test(h)).slice(0, 25)

  const products = new Map<string, Product>(), bySku = new Map<string, Product>(), late: { r: string[]; parent: string; sku: string }[] = []; const orphans: { sku: string; parent: string }[] = []
  const names = new Map<string, string[]>()
  const add = (product: Product, r: string[], key: string) => {
    let opts = names.get(key); if (!opts) { opts = optionCols.length ? optionCols.map(o => (r[o.name] ?? '').trim()).filter(n => n && n !== 'Title') : plainOptions.filter(i => (r[i] ?? '').trim()).map(i => header[i].replace(/^./, c => c.toUpperCase())); names.set(key, opts) }
    product.optionNames = opts
    const sale = num(get(r, 'sale')), price = num(get(r, 'price')), regular = num(get(r, 'regular')); const qty = num(get(r, 'qty')); const stock = get(r, 'stock')
    const v: Variant = { id: `${key}-${product.variants.length}`, sku: get(r, 'sku'), options: optionCols.length ? opts.map((_, i) => (r[optionCols[i].value] ?? '').trim()) : plainOptions.slice(0, opts.length).map(i => (r[i] ?? '').trim()),
      price: sale ?? price, compareAt: sale != null ? price ?? undefined : regular, barcode: get(r, 'barcode')?.replace(/^'/, ''), mpn: get(r, 'mpn'), quantity: qty ?? undefined, image: at.variantImage !== undefined ? get(r, 'variantImage') || null : undefined, cost: num(get(r, 'cost')) ?? undefined, map: num(get(r, 'map')) ?? undefined,
      available: stock !== undefined && stock !== '' ? /^(1|yes|true|in ?stock|instock)/i.test(stock) : qty != null ? qty > 0 : undefined }
    product.variants.push(v)
  }
  for (const r of rows.slice(1)) {
    const kind = get(r, 'kind')?.toLowerCase() ?? '', sku = get(r, 'sku') ?? '', parent = get(r, 'parent') ?? ''
    if (/variation/.test(kind) || (parent && !shopify)) { late.push({ r, parent: parent.replace(/^id:/i, ''), sku }); continue }
    const key = get(r, 'handle') || sku || get(r, 'id') || `${get(r, 'title')}`; let p = products.get(key)
    const image = get(r, 'image')
    if (!p) {
      const status = get(r, 'published')?.toLowerCase()
      p = { id: key, title: get(r, 'title') ?? '', url: get(r, 'url') ?? '', description: at.description === undefined ? undefined : stripHtml(get(r, 'description')!), brand: get(r, 'brand'), category: get(r, 'category') ?? '', tags: (get(r, 'tags') ?? '').split(',').map(t => t.trim()).filter(Boolean), images: at.image === undefined ? undefined : [], optionNames: [], variants: [], currency: get(r, 'currency') || undefined,
        published: status === undefined ? undefined : !/^(0|no|false|draft|archived|hidden|private|disabled|not visible.*|-1)$/.test(status), attributes: Object.fromEntries(extra.map(({ h, i }) => [h, (r[i] ?? '').trim()])) }
      products.set(key, p); if (sku) bySku.set(sku, p); const id = get(r, 'id'); if (id) bySku.set(id, p)
    }
    if (image) for (const src of image.split(/,\s*(?=https?:)|\|/)) p.images!.push({ src: src.trim(), alt: at.alt === undefined ? undefined : get(r, 'alt') })
    if (shopify ? sku || get(r, 'price') || !p.variants.length : !/^variable/.test(kind)) add(p, r, key)
  }
  for (const { r, parent, sku } of late) { const p = bySku.get(parent) ?? products.get(parent); if (p) add(p, r, p.id); else orphans.push({ sku: sku || get(r, 'title') || 'Unnamed row', parent }) }
  const list = [...products.values()].filter(p => p.variants.length || p.title); if (!list.length) throw new CsvError('csv_empty')
  return { platform: shopify ? 'Shopify' : 'CSV', source: 'csv', products: list.slice(0, limit), orphans: late.length ? orphans : undefined, total: list.length }
}
