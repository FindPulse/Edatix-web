import { FetchError, safeFetch, type Fetched } from '@/lib/server/safe-fetch'
import { imageSize, parsePage, productFacts } from './page'
import { parseRobots } from './robots'
import { decode, stripHtml } from './text'
import type { Catalog, Category, Product } from './types'

export const LIMIT = 500
export type Progress = (stage: 'finding' | 'products' | 'pages' | 'images' | 'checking', done?: number, total?: number) => void
export class ReadError extends Error { constructor(public code: 'unreachable' | 'blocked' | 'login' | 'unsupported' | 'empty' | 'robots') { super(code) } }
type Session = { origin: string; allowed: (path: string) => boolean; sitemaps: string[]; home: string }

const json = <T,>(r: Fetched): T | undefined => { try { return JSON.parse(r.text) as T } catch { return undefined } }
const refused = (status: number) => [401, 403, 429, 430, 503].includes(status)
/** Real WordPress code, not a page that only mentions WooCommerce in its text. */
export const isWordPress = (html: string) => /\/wp-(content|includes|json)\/|\/plugins\/woocommerce|class=["'][^"']*\bwoocommerce/i.test(html)
/** The store sent us to a sign-in or password page, so shoppers cannot see its products without an account. */
export const isLoginPage = (url: string) => /\/(wp-login\.php|login|log-in|signin|sign-in|password)\/?$/i.test(new URL(url).pathname)
/** Evenly spread sample, so a large catalog is not judged on its newest products only. */
export function sample<T>(items: T[], n: number, key: (item: T) => string): T[] {
  if (items.length <= n) return items
  const sorted = items.map((item, i) => ({ item, i, k: key(item) })).sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : a.i - b.i)
  return Array.from({ length: n }, (_, i) => sorted[Math.floor(i * sorted.length / n)].item)
}
/** Run a queue politely: few at once, a pause between starts, and stop when the time budget is gone. */
export async function pool<T>(items: T[], work: (item: T) => Promise<void | 'stop' | 'slow'>, o: { size: number; gap: number; until: number; tick?: (done: number) => void }) {
  let next = 0, done = 0, stop = false, slot = Date.now(), gap = o.gap, refusals = 0
  await Promise.all(Array.from({ length: Math.min(o.size, items.length) }, async () => {
    while (!stop && next < items.length && Date.now() < o.until) {
      const item = items[next++]
      const wait = slot - Date.now(); slot = Math.max(slot, Date.now()) + gap
      if (wait > 0) await new Promise(r => setTimeout(r, wait))
      const result = await work(item).catch(() => undefined)
      if (result === 'stop') stop = true
      // The store asked us to slow down: everyone waits, the pace halves, and we stop if it keeps refusing.
      else if (result === 'slow') { if (++refusals > 8) stop = true; slot = Math.max(slot, Date.now() + 6_000); gap = Math.min(gap * 2, 2_000) }
      else refusals = 0
      o.tick?.(++done)
    }
  }))
  return done
}

export async function openStore(store: string): Promise<Session> {
  let home: Fetched
  try { home = await safeFetch(new URL('/', store), { accept: 'text/html' }) } catch (e) { throw new ReadError(e instanceof FetchError && e.code === 'blocked_address' ? 'unsupported' : 'unreachable') }
  // Checked first: a private store often has a security wall on its login page too.
  if (isLoginPage(home.url) && !isLoginPage(store)) throw new ReadError('login')
  if (refused(home.status)) throw new ReadError('blocked')
  if (home.status >= 400) throw new ReadError('unreachable')
  const origin = new URL(home.url).origin
  const file = await safeFetch(`${origin}/robots.txt`, { maxBytes: 500_000 }).catch(() => undefined)
  const robots = parseRobots(file && file.status === 200 && !/^\s*</.test(file.text) ? file.text : '')
  return { origin, home: home.text, ...robots }
}

/* ── Shopify ── */
type ShopifyProduct = { id: number; title: string; handle: string; body_html: string | null; vendor: string; product_type: string; tags: string[] | string; images: { src: string; width?: number; height?: number; alt?: string | null; variant_ids?: number[] }[]; options: { name: string }[]; variants: { id: number; title: string; sku: string | null; option1: string | null; option2: string | null; option3: string | null; price: string; compare_at_price: string | null; available?: boolean; featured_image?: { src: string } | null }[] }
export function fromShopify(p: ShopifyProduct, origin: string): Product {
  const names = p.options.map(o => o.name).filter(n => n !== 'Title')
  return {
    id: String(p.id), title: p.title, url: `${origin}/products/${p.handle}`, description: stripHtml(p.body_html ?? ''), brand: p.vendor ?? '', category: p.product_type ?? '',
    tags: Array.isArray(p.tags) ? p.tags : String(p.tags ?? '').split(',').map(t => t.trim()).filter(Boolean), images: p.images.map(i => ({ src: i.src, width: i.width, height: i.height, alt: i.alt })), optionNames: names, published: true,
    variants: p.variants.map(v => ({ id: String(v.id), title: v.title, sku: v.sku ?? '', options: names.map((_, i) => [v.option1, v.option2, v.option3][i] ?? ''), price: v.price === '' || v.price == null ? null : Number(v.price), compareAt: v.compare_at_price ? Number(v.compare_at_price) : null, available: v.available, image: v.featured_image === undefined ? undefined : v.featured_image?.src ?? null })),
  }
}
async function readShopify(s: Session, first: Fetched, progress: Progress): Promise<Catalog> {
  const all = json<{ products: ShopifyProduct[] }>(first)?.products ?? []
  let page = 1, last = all.length, more = false
  while (last >= 200 && page < 8) {
    const r = await safeFetch(`${s.origin}/products.json?limit=250&page=${++page}`, { maxBytes: 12_000_000, timeout: 25_000 }).catch(() => undefined)
    const list = r?.status === 200 ? json<{ products: ShopifyProduct[] }>(r)?.products : undefined
    if (!list) { more = true; break }
    all.push(...list); last = list.length; progress('products', all.length)
    if (page === 8 && last >= 200) more = true
  }
  let categories: Category[] | undefined
  if (s.allowed('/collections.json')) {
    const r = await safeFetch(`${s.origin}/collections.json?limit=250`, { maxBytes: 4_000_000 }).catch(() => undefined)
    categories = r?.status === 200 ? json<{ collections: { title: string; handle: string; products_count?: number }[] }>(r)?.collections?.filter(c => typeof c.products_count === 'number').map(c => ({ name: c.title, url: `${s.origin}/collections/${c.handle}`, count: c.products_count! })) : undefined
  }
  const unique = [...new Map(all.map(p => [p.id, p])).values()]
  return { platform: 'Shopify', source: 'link', products: sample(unique, LIMIT, p => p.product_type ?? '').map(p => fromShopify(p, s.origin)), categories, total: unique.length, totalIsMinimum: more }
}
/** Shopify's public product file also carries barcodes, which the product list leaves out. */
async function shopifyBarcodes(s: Session, catalog: Catalog, until: number, progress: Progress) {
  let read = 0
  await pool(catalog.products, async p => {
    const path = `${new URL(p.url).pathname}.js`; if (!s.allowed(path)) return 'stop'
    const r = await safeFetch(s.origin + path, { maxBytes: 2_000_000, timeout: 10_000 })
    if (refused(r.status)) return 'slow'
    const data = r.status === 200 ? json<{ variants: { id: number; barcode?: string | null }[] }>(r) : undefined
    if (data) read++
    for (const v of data?.variants ?? []) { const mine = p.variants.find(x => x.id === String(v.id)); if (mine && v.barcode !== undefined) mine.barcode = v.barcode ?? '' }
  }, { size: 4, gap: 220, until, tick: n => progress('pages', n, catalog.products.length) })
  return read
}

/* ── WooCommerce ── */
type WooProduct = { id: number; name: string; permalink: string; sku: string; short_description: string; description: string; type: string; prices?: { price: string; regular_price: string; sale_price: string; currency_code: string; currency_minor_unit: number; price_range?: unknown }; images: { src: string; alt: string }[]; categories: { name: string }[]; tags: { name: string }[]; brands?: { name: string }[]; attributes: { name: string; has_variations: boolean; terms: { name: string }[] }[]; variations?: { id: number; attributes: { name: string; value: string }[] }[]; is_in_stock?: boolean; is_on_backorder?: boolean }
export function fromWoo(p: WooProduct): Product {
  const unit = 10 ** (p.prices?.currency_minor_unit ?? 2); const amount = (v?: string) => v === undefined || v === '' ? null : Number(v) / unit
  const names = p.attributes.filter(a => a.has_variations).map(a => a.name)
  const base = { price: amount(p.prices?.price), compareAt: p.prices && !p.prices.price_range && p.prices.regular_price !== p.prices.price ? amount(p.prices.regular_price) : null }
  return {
    id: String(p.id), title: decode(p.name), url: p.permalink, description: stripHtml(`${p.description || ''} ${p.short_description || ''}`), brand: p.brands ? decode(p.brands[0]?.name ?? '') : undefined, category: decode(p.categories[0]?.name ?? ''), tags: p.tags.map(t => decode(t.name)),
    images: p.images.map(i => ({ src: i.src, alt: i.alt })), optionNames: names, currency: p.prices?.currency_code, published: true, attributes: Object.fromEntries(p.attributes.map(a => [a.name, a.terms.map(t => decode(t.name)).join(', ')])),
    // The public list gives one price and stock state per product; variations carry only their option values.
    variants: p.variations?.length ? p.variations.map((v, i) => ({ id: String(v.id), sku: i ? undefined : p.sku, options: names.map(n => decode(v.attributes.find(a => a.name === n)?.value ?? 'Any')), price: base.price, compareAt: base.compareAt, available: p.is_in_stock })) : [{ id: String(p.id), sku: p.sku ?? '', options: [], ...base, available: p.is_in_stock }],
  }
}
async function readWoo(s: Session, first: Fetched, base: string, progress: Progress): Promise<Catalog> {
  const all = json<WooProduct[]>(first) ?? []
  const total = Number(first.headers['x-wp-total']) || all.length; const pages = Number(first.headers['x-wp-totalpages']) || 1
  const wanted = [...new Set(pages <= 5 ? [2, 3, 4, 5].filter(n => n <= pages) : [1, 2, 3, 4].map(i => 1 + Math.floor(i * (pages - 1) / 4)))]
  for (const n of wanted) { const r = await safeFetch(`${base}/products?per_page=100&page=${n}`, { maxBytes: 12_000_000, timeout: 30_000 }).catch(() => undefined); if (r?.status === 200) all.push(...json<WooProduct[]>(r) ?? []); progress('products', all.length, Math.min(total, LIMIT)) }
  const r = await safeFetch(`${base}/products/categories?per_page=100`, { maxBytes: 2_000_000 }).catch(() => undefined)
  const categories = r?.status === 200 ? json<{ name: string; count: number; permalink: string }[]>(r)?.map(c => ({ name: decode(c.name), url: c.permalink, count: c.count })) : undefined
  return { platform: 'WooCommerce', source: 'link', products: [...new Map(all.map(p => [p.id, p])).values()].slice(0, LIMIT).map(fromWoo), categories, total }
}

/* ── Any other platform: sitemap, then the product code on each page ── */
const bareHost = (u: URL) => u.host.replace(/^www\./, '')
/** `sure` holds the addresses that the sitemap itself marks as products. */
async function sitemapUrls(s: Session) {
  const queue = s.sitemaps.length ? s.sitemaps.slice(0, 5) : [`${s.origin}/sitemap.xml`, `${s.origin}/xmlsitemap.php`]
  const found = new Set<string>(), sure = new Set<string>(); let files = 0, partial = false
  const host = bareHost(new URL(s.origin))
  // Stores often list addresses with and without “www”. Both are the same store.
  const own = (raw: string) => { try { const x = new URL(raw); return bareHost(x) === host && x.pathname !== '/' && s.allowed(x.pathname) ? new URL(x.pathname + x.search, s.origin).href : undefined } catch { return undefined } }
  while (queue.length && files < 15) {
    if (found.size >= 20_000) { partial = true; break }
    const url = queue.shift()!; files++
    const r = await safeFetch(url, { maxBytes: 10_000_000, timeout: 20_000 }).catch(() => undefined); if (r?.status !== 200) continue
    let text = r.text
    if (/\.gz($|\?)/.test(url) && r.body[0] === 0x1f) { const { gunzipSync } = await import('node:zlib'); try { text = gunzipSync(r.body, { maxOutputLength: 30_000_000 }).toString('utf8') } catch { continue } }
    if (/<sitemapindex/i.test(text)) {
      const locs = [...text.matchAll(/<loc>\s*(?:<!\[CDATA\[)?([^<\]]+)/g)].map(m => decode(m[1].trim())), named = locs.filter(l => /product/i.test(l))
      const next = named.length ? named : locs; if (next.length > 12) partial = true
      queue.push(...Array.from({ length: Math.min(12, next.length) }, (_, i) => next[Math.floor(i * next.length / Math.min(12, next.length))]))
      continue
    }
    const products = /product/i.test(url) && !/categor|brand/i.test(url), entries = text.split(/<url\b[^>]*>/i).slice(1)
    // A very large file is sampled evenly, so one part of the store cannot crowd out the rest.
    const step = Math.max(1, Math.ceil(entries.length / 4_000)); if (step > 1) partial = true
    for (let i = 0; i < entries.length; i += step) {
      const loc = entries[i].match(/<loc>\s*(?:<!\[CDATA\[)?([^<\]]+)/)?.[1]; const u = loc && own(decode(loc.trim())); if (!u) continue
      if (products || /\/(products?|p|item)\//i.test(u) || /<image:loc>[^<]*\/catalog\/product\//i.test(entries[i])) { sure.add(u); found.add(u) }
      else if (!/\/(blog|page|category|categories|tag|about|contact|news|article)s?\//i.test(u)) found.add(u)
    }
  }
  return { all: [...found], sure: [...sure], partial }
}
/** No clear product addresses: open a few pages of each kind and keep the kinds that turn out to be products. */
async function probe(urls: string[], until: number) {
  const kind = (u: string) => { const parts = new URL(u).pathname.split('/').filter(Boolean); return `${parts.length > 1 ? parts[0] : ''}:${parts.length}:${/\d{4,}/.test(parts.at(-1) ?? '')}:${parts.at(-1)?.split('.')[1] ?? ''}` }
  const kinds = new Map<string, string[]>(); for (const u of urls) { const k = kind(u); const l = kinds.get(k); if (l) l.push(u); else kinds.set(k, [u]) }
  const good = new Set<string>(); let opened = 0; const tries = [...kinds].sort((a, b) => b[1].length - a[1].length).slice(0, 14).flatMap(([k, l]) => sample(l, 4, u => u).map(u => ({ k, u })))
  await pool(tries, async ({ k, u }) => { const r = await safeFetch(u, { maxBytes: 2_500_000, timeout: 12_000, accept: 'text/html' }); if (refused(r.status)) return 'slow'; if (r.status === 200) { opened++; if (parsePage(r.text, r.url).productMarkup === 'ok') good.add(k) } }, { size: 4, gap: 250, until })
  return { urls: good.size ? [...good].flatMap(k => kinds.get(k)!) : urls, opened }
}
async function readPages(s: Session, until: number, progress: Progress): Promise<Catalog> {
  const { all, sure, partial } = await sitemapUrls(s); if (!all.length) throw new ReadError('unsupported')
  const clear = sure.length > 20, probed = !clear && all.length > 60 ? await probe(all, Math.min(until, Date.now() + 45_000)) : undefined, pool0 = clear ? sure : probed?.urls ?? all
  const known = new Set(sure), pick = sample(pool0, LIMIT, u => u)
  const products: Product[] = []; let tried = 0, bad = 0, opened = probed?.opened ?? 0
  await pool(pick, async url => {
    tried++
    if (tried > 80 && products.length < 3) return 'stop'
    const r = await safeFetch(url, { maxBytes: 2_500_000, timeout: 12_000, accept: 'text/html' })
    if (refused(r.status)) { bad++; return 'slow' }
    if (r.status !== 200) return
    opened++
    const page = parsePage(r.text, r.url); const facts = productFacts(r.text)
    // Without product code we count the page only when the store's own sitemap says it is a product.
    if (page.productMarkup !== 'ok' && !known.has(url)) return
    const name = decode(facts?.name || page.name || page.title); if (!name) return
    const offer = page.offers.find(o => o.price !== undefined), stock = page.offers.flatMap(o => o.availability ?? [])
    products.push({ id: r.url, title: name, url: r.url, description: facts?.description ? stripHtml(facts.description) : undefined, brand: page.brand, category: facts?.category, tags: [], images: facts ? (facts.image ? [{ src: new URL(facts.image, r.url).href }] : []) : undefined, optionNames: [], currency: offer?.currency, published: true, page,
      variants: [{ id: r.url, sku: facts?.sku, options: [], price: offer?.price, compareAt: undefined, barcode: page.gtin, mpn: page.mpn, available: stock.length ? stock.some(a => /instock|limited|onlineonly/i.test(a)) : undefined }] })
  }, { size: 4, gap: 250, until, tick: n => progress('pages', n, pick.length) })
  if (!products.length) throw new ReadError(opened < 5 && bad > opened ? 'blocked' : 'unsupported')
  const home = s.home; const platform = /cdn\d*\.bigcommerce\.com|stencil/i.test(home) ? 'BigCommerce' : /Magento_|\/mage\/|static\/version\d+|data-image-optimizing-origin/i.test(home) ? 'Magento' : 'Other'
  return { platform, source: 'link', products, total: clear ? Math.max(sure.length, products.length) : products.length, totalIsMinimum: partial || (!clear && pick.length < pool0.length) || undefined }
}

export type Needs = { pages: boolean; barcodes: boolean; images: boolean }
export async function readStore(store: string, needs: Needs, until: number, progress: Progress): Promise<{ catalog: Catalog; pagesRead: number; pagesWanted: number; origin: string }> {
  progress('finding')
  const s = await openStore(store)
  let catalog: Catalog | undefined, blocked = false
  const shopifyHint = /cdn\.shopify\.com|Shopify\.theme/i.test(s.home), wooHint = isWordPress(s.home)
  if (s.allowed('/products.json') && !wooHint) {
    const r = await safeFetch(`${s.origin}/products.json?limit=250`, { maxBytes: 12_000_000, timeout: 25_000 }).catch(() => undefined)
    if (r && refused(r.status)) blocked = true
    if (r?.status === 200 && Array.isArray(json<{ products?: unknown[] }>(r)?.products)) catalog = await readShopify(s, r, progress)
  } else if (shopifyHint) throw new ReadError('robots')
  if (!catalog && !shopifyHint) {
    const base = `${s.origin}/wp-json/wc/store/v1`
    if (wooHint && s.allowed('/wp-json/wc/store/v1/products')) {
      const r = await safeFetch(`${base}/products?per_page=100`, { maxBytes: 12_000_000, timeout: 30_000 }).catch(() => undefined)
      if (r && refused(r.status)) blocked = true
      if (r?.status === 200 && Array.isArray(json(r))) catalog = await readWoo(s, r, base, progress)
    }
  }
  if (catalog && !catalog.products.length) throw new ReadError('empty')
  if (!catalog) {
    if (shopifyHint && blocked) throw new ReadError('blocked')
    try { catalog = await readPages(s, until, progress) } catch (e) { throw blocked && e instanceof ReadError ? new ReadError('blocked') : e }
    if (needs.images) await measureImages(catalog, Date.now() + 40_000 < until ? until : Date.now() + 15_000, progress)
    return { catalog, pagesRead: catalog.products.length, pagesWanted: catalog.products.length, origin: s.origin }
  }
  // Judge the categories shoppers can reach from the home page; stores keep many old, unlinked ones.
  if (catalog.categories) { const linked = catalog.categories.filter(c => c.url && new RegExp(`${new URL(c.url).pathname.replace(/\/$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=["'/?#])`, 'i').test(s.home)); catalog.categories = linked.length >= 3 ? linked : undefined }
  progress('products', catalog.products.length, catalog.products.length)
  const imageTime = needs.images ? 50_000 : 0
  let pagesRead = 0
  const files = needs.barcodes && catalog.platform === 'Shopify'
  if (files) pagesRead = await shopifyBarcodes(s, catalog, until - imageTime, progress)
  const wantPages = needs.pages || (needs.barcodes && catalog.platform !== 'Shopify')
  if (wantPages) {
    await pool(catalog.products, async p => {
      if (!s.allowed(new URL(p.url).pathname)) return
      const r = await safeFetch(p.url, { maxBytes: 2_500_000, timeout: 12_000, accept: 'text/html' })
      if (refused(r.status)) return 'slow'
      if (r.status !== 200) return
      p.page = parsePage(r.text, r.url); pagesRead++
      if (p.brand === undefined) p.brand = p.page.brand
      if (p.variants.length === 1) { p.variants[0].barcode ??= p.page.gtin; p.variants[0].mpn ??= p.page.mpn }
    }, { size: 4, gap: 250, until: until - imageTime, tick: n => progress('pages', n, catalog.products.length) })
  }
  if (needs.images) await measureImages(catalog, until, progress)
  return { catalog, pagesRead, pagesWanted: wantPages || files ? catalog.products.length : 0, origin: s.origin }
}
/** First image of each product: does it load, and how big is the original? Only its first bytes are read. */
async function measureImages(catalog: Catalog, until: number, progress: Progress) {
  const targets = catalog.products.filter(p => p.images?.length)
  await pool(targets, async p => {
    const image = p.images![0]
    const known = Boolean(image.width && image.height); const bytes = known ? 1_024 : 65_536
    const read = () => safeFetch(image.src, { maxBytes: bytes, timeout: 8_000, headers: { range: `bytes=0-${bytes - 1}` }, accept: 'image/*' }).catch(() => undefined)
    let r = await read(); if (!r || r.status >= 500) r = await read()
    if (r && [404, 410].includes(r.status)) image.broken = true
    else if (r && r.status < 300 && known) image.broken = false
    else if (r && r.status < 300) { const size = imageSize(r.body); if (size) { image.broken = false; Object.assign(image, size) } }
  }, { size: 6, gap: catalog.platform === 'Shopify' ? 25 : 60, until, tick: n => progress('images', n, targets.length) })
}
