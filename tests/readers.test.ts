import { describe, expect, it } from 'vitest'
import { CsvError, readCsv } from '@/lib/checks/csv'
import { imageSize, parsePage } from '@/lib/checks/page'
import { fromShopify, fromWoo, sample } from '@/lib/checks/read-store'
import { parseRobots } from '@/lib/checks/robots'
import { canonicalSize, unitOf, validGtin } from '@/lib/checks/text'
import { checkUrl, isPublicAddress, safeFetch } from '@/lib/server/safe-fetch'

describe('safe fetch', () => {
  it('refuses private, local and odd addresses', async () => {
    for (const a of ['127.0.0.1', '10.1.2.3', '169.254.169.254', '192.168.0.1', '172.20.0.1', '100.64.0.1', '0.0.0.0', '::1', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', '64:ff9b::7f00:1', '2002:7f00:1::']) expect(isPublicAddress(a), a).toBe(false)
    for (const a of ['8.8.8.8', '23.227.38.65', '2620:127:f00f:5::']) expect(isPublicAddress(a), a).toBe(true)
    for (const u of ['http://127.0.0.1/', 'http://[::1]/', 'http://2130706433/', 'http://localhost/', 'https://shop.test:8080/', 'https://user:pw@shop.com/', 'ftp://shop.com/', 'http://db.internal/']) expect(() => checkUrl(u), u).toThrow()
    await expect(safeFetch('http://169.254.169.254/latest/meta-data')).rejects.toThrow()
  })
})
it('checks GTIN digits', () => { for (const g of ['036000291452', '4006381333931', '96385074', '00012345600012']) expect(validGtin(g), g).toBe(true); for (const g of ['036000291453', '123', 'ABC123456789', '000000000000']) expect(validGtin(g), g).toBe(false) })
it('reads sizes and units', () => { expect(canonicalSize('X-Large')).toBe('XL'); expect(canonicalSize('10')).toBeUndefined(); expect(unitOf('20"')).toEqual({ written: '"', unit: 'in' }); expect(unitOf('20 Inches')!.unit).toBe('in'); expect(unitOf('Red')).toBeUndefined(); expect(unitOf('245/40R18')).toBeUndefined() })
it('follows robots.txt', () => {
  const r = parseRobots('User-agent: *\nDisallow: /cart\nDisallow: /*.json$\nAllow: /products.json$\nSitemap: https://a.test/s.xml\n\nUser-agent: Googlebot\nDisallow: /')
  expect(r.allowed('/products.json')).toBe(true); expect(r.allowed('/collections.json')).toBe(false); expect(r.allowed('/cart')).toBe(false); expect(r.allowed('/products/a')).toBe(true); expect(r.sitemaps).toEqual(['https://a.test/s.xml'])
  expect(parseRobots('User-agent: *\nDisallow: /').allowed('/x')).toBe(false); expect(parseRobots('').allowed('/x')).toBe(true)
})
it('reads a product page', () => {
  const page = parsePage(`<html><head><title>Lamp &amp; Co</title><meta content="A lamp" name="description"><link rel="canonical" href="/p/lamp"></head><body><footer>Special order</footer><img src="a.jpg"><img src="b.jpg" alt="Lamp"><script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Product","name":"Lamp","brand":{"@type":"Brand","name":"Acme"},"gtin13":"4006381333931","offers":{"@type":"Offer","price":"1,299.50","priceCurrency":"USD","availability":"https://schema.org/InStock"}}]}</script></body></html>`, 'https://a.test/p/lamp?x=1')
  expect(page).toMatchObject({ title: 'Lamp & Co', description: 'A lamp', canonical: 'https://a.test/p/lamp', productMarkup: 'ok', brand: 'Acme', gtin: '4006381333931', images: 2, imagesWithoutAlt: 1, offers: [{ price: 1299.5, currency: 'USD', availability: 'InStock' }] }); expect(page.text).not.toContain('Special order')
  expect(parsePage('<script type="application/ld+json">{"@type":"Product", bad}</script>', 'https://a.test/').productMarkup).toBe('broken'); expect(parsePage('<p>x</p>', 'https://a.test/').productMarkup).toBe('missing')
})
it('reads variant offers inside a product group', () => { expect(parsePage('<script type="application/ld+json">{"@type":"ProductGroup","hasVariant":[{"@type":"Product","offers":{"price":10}},{"@type":"Product","offers":{"price":12}}]}</script>', 'https://a.test/').offers.map(o => o.price)).toEqual([10, 12]) })
it('reads image sizes from the first bytes', () => { const b = Buffer.alloc(30); b.writeUInt32BE(0x89504e47, 0); b.writeUInt32BE(640, 16); b.writeUInt32BE(480, 20); expect(imageSize(b)).toEqual({ width: 640, height: 480 }); const j = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 4, 1, 1, 0xff, 0xc0, 0, 17, 8, 1, 0xf4, 3, 0x20, 0, 0, 0, 0]); expect(imageSize(j)).toEqual({ width: 800, height: 500 }) })
it('maps Shopify and WooCommerce products', () => {
  const s = fromShopify({ id: 1, title: 'Tee', handle: 'tee', body_html: '<p>Soft</p>', vendor: 'Acme', product_type: 'Shirts', tags: ['a'], images: [{ src: 'x', width: 10, height: 20 }], options: [{ name: 'Size' }], variants: [{ id: 2, title: 'S', sku: null, option1: 'S', option2: null, option3: null, price: '10.00', compare_at_price: '', available: true, featured_image: null }] }, 'https://a.test')
  expect(s).toMatchObject({ url: 'https://a.test/products/tee', description: 'Soft', optionNames: ['Size'] }); expect(s.variants[0]).toMatchObject({ options: ['S'], price: 10, compareAt: null, sku: '', image: null })
  const w = fromWoo({ id: 1, name: 'Tee &amp; Co', permalink: 'https://a.test/p', sku: 'T', short_description: '', description: '', type: 'simple', prices: { price: '1000', regular_price: '1500', sale_price: '1000', currency_code: 'USD', currency_minor_unit: 2 }, images: [], categories: [], tags: [], attributes: [], is_in_stock: true })
  expect(w).toMatchObject({ title: 'Tee & Co', currency: 'USD' }); expect(w.variants[0]).toMatchObject({ price: 10, compareAt: 15, available: true })
})
it('samples across the whole catalog', () => { const items = Array.from({ length: 1000 }, (_, i) => ({ i, k: i < 900 ? 'a' : 'b' })); const s = sample(items, 100, x => x.k); expect(s).toHaveLength(100); expect(s.filter(x => x.k === 'b')).toHaveLength(10) })
describe('CSV', () => {
  it('reads a Shopify export with several rows per product', () => {
    const c = readCsv('Handle,Title,Body (HTML),Vendor,Type,Tags,Published,Option1 Name,Option1 Value,Variant SKU,Variant Price,Variant Compare At Price,Variant Barcode,Image Src,Image Alt Text,Variant Image,Cost per item,Variant Inventory Qty\ntee,Tee,"<p>Soft, ""warm""</p>",Acme,Shirts,,TRUE,Size,S,T-S,10,15,036000291452,https://x/1.jpg,Front,,4,3\ntee,,,,,,,,M,T-M,10,,,https://x/2.jpg,,,4,0\n')
    expect(c.products).toHaveLength(1); const [t] = c.products; expect(t).toMatchObject({ title: 'Tee', brand: 'Acme', category: 'Shirts', description: 'Soft, "warm"', published: true, optionNames: ['Size'] }); expect(t.images).toHaveLength(2); expect(t.variants.map(v => [v.options[0], v.price, v.compareAt, v.cost, v.available])).toEqual([['S', 10, 15, 4, true], ['M', 10, null, 4, false]])
  })
  it('links WooCommerce variations and reports orphans', () => {
    const c = readCsv('ID,Type,SKU,Name,Published,In stock?,Regular price,Sale price,Categories,Images,Parent,Attribute 1 name,Attribute 1 value(s)\n1,variable,P,Tee,1,1,,,Shirts,,,Size,"S, M"\n2,variation,P-S,Tee - S,1,1,20,15,,,P,Size,S\n3,variation,Q-S,Lost,1,1,20,,,,GONE,Size,S\n')
    expect(c.products).toHaveLength(1); expect(c.products[0].variants).toHaveLength(1); expect(c.products[0].variants[0]).toMatchObject({ price: 15, compareAt: 20, options: ['S'] }); expect(c.orphans).toEqual([{ sku: 'Q-S', parent: 'GONE' }])
  })
  it('refuses customer files and files with no product columns', () => { const code = (t: string) => { try { readCsv(t); return '' } catch (e) { return (e as CsvError).code } }; expect(code('Title,SKU,Customer Name,Email\na,b,c,d')).toBe('csv_private'); expect(code('a,b\n1,2')).toBe('csv_columns'); expect(code('Title,SKU')).toBe('csv_empty') })
})
