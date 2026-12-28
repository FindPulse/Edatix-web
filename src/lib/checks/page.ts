import { decode, stripHtml } from './text'
import type { Page, PageOffer } from './types'

const attr = (tag: string, name: string) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? decode(m[1] ?? m[2] ?? m[3] ?? '') : undefined }
const list = (v: unknown): unknown[] => Array.isArray(v) ? v : v === undefined || v === null ? [] : [v]
type Node = Record<string, unknown>
const isNode = (v: unknown): v is Node => typeof v === 'object' && v !== null && !Array.isArray(v)
const is = (n: Node, type: string) => list(n['@type']).some(t => String(t).toLowerCase().replace(/^https?:\/\/schema.org\//, '') === type)
const str = (v: unknown): string | undefined => typeof v === 'string' ? decode(v).trim() || undefined : typeof v === 'number' ? String(v) : isNode(v) ? str(v.name) : Array.isArray(v) ? str(v[0]) : undefined
export const toPrice = (v: unknown) => { if (typeof v === 'number') return Number.isFinite(v) ? v : undefined; if (typeof v !== 'string') return undefined; const s = v.replace(/[^\d.,-]/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(',', '.'); const n = parseFloat(s); return Number.isFinite(n) ? n : undefined }

function offersOf(node: Node): PageOffer[] {
  return list(node.offers).filter(isNode).flatMap(o => {
    if (is(o, 'aggregateoffer') && list(o.offers).length) return offersOf(o)
    const spec = list(o.priceSpecification).filter(isNode)[0]
    const base = { currency: str(o.priceCurrency) ?? str(spec?.priceCurrency), availability: str(o.availability)?.split('/').pop() }
    if (is(o, 'aggregateoffer')) return [{ ...base, price: toPrice(o.lowPrice) }, { ...base, price: toPrice(o.highPrice) }]
    return [{ ...base, price: toPrice(o.price) ?? toPrice(spec?.price) }]
  })
}
export const PROP65 = /prop(?:osition)?\.?\s*65|p65warnings|known to the state of california/i
export const FDA_DISCLAIMER = /not (?:been )?evaluated by the (?:food (?:and|&) drug administration|fda|u\.?s\.? food)/i
/** Image file name without folder, query or the size suffix that Shopify and WordPress add. */
export const fileOf = (src: string) => src.split(/[?#]/)[0].split('/').pop()!.toLowerCase().replace(/(_\d*x\d*(_crop_\w+)?|-\d+x\d+)(?=\.\w+$)/, '')
/** Read what a shopper, a search engine and a feed crawler would see on one product page. */
export function parsePage(html: string, url: string): Page {
  const head = html.slice(0, 600_000)
  const metas = head.match(/<meta\b[^>]*>/gi) ?? []
  const meta = (name: string) => { const tag = metas.find(m => (attr(m, 'name') ?? attr(m, 'property'))?.toLowerCase() === name); return tag ? attr(tag, 'content')?.trim() : undefined }
  const canonicalTag = (head.match(/<link\b[^>]*>/gi) ?? []).find(l => attr(l, 'rel')?.toLowerCase() === 'canonical')
  let canonical = canonicalTag ? attr(canonicalTag, 'href')?.trim() ?? '' : ''
  try { if (canonical) canonical = new URL(canonical, url).href } catch { /* keep the raw value: it is wrong and gets reported */ }

  let broken = false
  const products: Node[] = []
  const walk = (v: unknown, depth = 0) => { if (depth > 6) return; for (const n of list(v)) if (isNode(n)) { if (is(n, 'product') || is(n, 'productgroup')) products.push(n); else { walk(n['@graph'], depth + 1); walk(n.mainEntity, depth + 1) } } }
  for (const m of html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
    const raw = m[1].trim().replace(/^<!--|-->$/g, '').replace(/^\/\*<!\[CDATA\[\*\/|\/\*\]\]>\*\/$/g, '')
    if (!raw) continue
    try { walk(JSON.parse(raw)) } catch { try { walk(JSON.parse(raw.replace(/[\u0000-\u001f]+/g, ' '))) } catch { if (/"@type"\s*:\s*"Product/i.test(raw)) broken = true } }
  }
  const main = products[0]
  const variants = products.flatMap(p => list(p.hasVariant).filter(isNode))
  const offers = [...products, ...variants].flatMap(offersOf)
  const pick = (...keys: string[]) => { for (const n of [main, ...variants]) for (const k of keys) { const v = n && str(n[k]); if (v) return v } return undefined }
  const micro = !main && /itemtype\s*=\s*["']https?:\/\/schema\.org\/Product["']/i.test(html)
  if (micro) {
    const prop = (name: string) => { const tag = html.match(new RegExp(`<[^>]+itemprop\\s*=\\s*["']${name}["'][^>]*>`, 'i'))?.[0]; return tag ? attr(tag, 'content') ?? attr(tag, 'href') : undefined }
    offers.push({ price: toPrice(prop('price')), currency: prop('priceCurrency'), availability: prop('availability')?.split('/').pop() })
  }
  const body = html.replace(/<(header|footer|nav)\b[\s\S]*?<\/\1>/gi, ' ')
  const gallery = (body.match(/<img\b[^>]*>/gi) ?? []).filter(t => { const w = Number(attr(t, 'width')); return !(w && w < 80) && !/icon|logo|badge|payment|pixel|sprite/i.test(t) && attr(t, 'aria-hidden') !== 'true' && attr(t, 'role') !== 'presentation' })
  const alts: Record<string, boolean> = {}
  for (const t of gallery) for (const src of [attr(t, 'src'), attr(t, 'data-src'), attr(t, 'data-large_image'), attr(t, 'srcset')?.split(' ')[0]]) { const f = src && fileOf(src); if (f) alts[f] = alts[f] || Boolean(attr(t, 'alt')?.trim()) }
  const everything = stripHtml(html)
  return {
    name: stripHtml(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '') || meta('og:title') || undefined,
    alts, hasProp65: PROP65.test(everything), hasFdaDisclaimer: FDA_DISCLAIMER.test(everything),
    title: stripHtml(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''), description: meta('description') ?? '', canonical,
    text: stripHtml(body).slice(0, 12_000), productMarkup: main || micro ? 'ok' : broken ? 'broken' : 'missing', offers,
    brand: pick('brand'), gtin: pick('gtin', 'gtin13', 'gtin12', 'gtin14', 'gtin8'), mpn: pick('mpn'),
    images: gallery.length, imagesWithoutAlt: gallery.filter(t => !attr(t, 'alt')?.trim()).length,
  }
}
export const productFacts = (html: string) => {
  const names: { name?: string; image?: string; sku?: string; description?: string; category?: string }[] = []
  for (const m of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) try {
    const visit = (v: unknown, d = 0) => { if (d < 6) for (const n of list(v)) if (isNode(n)) { if (is(n, 'product') || is(n, 'productgroup')) { const img = list(n.image)[0]; names.push({ name: str(n.name), image: isNode(img) ? str(img.url) ?? str(img.contentUrl) : str(img), sku: str(n.sku), description: str(n.description), category: str(n.category) }) } else { visit(n['@graph'], d + 1); visit(n.mainEntity, d + 1) } } }
    visit(JSON.parse(m[1]))
  } catch { /* reported by parsePage */ }
  return names[0]
}

/** Pixel size from the first bytes of a PNG, JPEG, GIF or WebP file. */
export function imageSize(b: Buffer): { width: number; height: number } | undefined {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
  if (b.length > 10 && b.toString('ascii', 0, 3) === 'GIF') return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) }
  if (b.length > 30 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16)
    if (kind === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 }
    if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return { width: (n & 0x3fff) + 1, height: ((n >> 14) & 0x3fff) + 1 } }
  }
  if (b.length > 4 && b.readUInt16BE(0) === 0xffd8) for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue }
    const m = b[i + 1]
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) }
    if (m === 0xff) { i++; continue }
    i += m >= 0xd0 && m <= 0xd9 ? 2 : 2 + b.readUInt16BE(i + 2)
  }
}
