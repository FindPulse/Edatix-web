/**
 * Common product format. Every platform reader and the CSV reader produce this shape, so one rule engine serves
 * all five checks. `undefined` always means "we could not see this" (the rule skips it); '' or null means "empty".
 */
export type Image = { src: string; width?: number; height?: number; alt?: string | null; broken?: boolean }
export type Variant = {
  id: string; title?: string; sku?: string; options: string[]; price?: number | null; compareAt?: number | null
  available?: boolean; quantity?: number; barcode?: string; mpn?: string; image?: string | null; cost?: number; map?: number
}
export type PageOffer = { price?: number; currency?: string; availability?: string }
export type Page = {
  title: string; description: string; canonical: string; text: string
  /** Product name from the share tags or the main heading. */
  name?: string
  productMarkup: 'ok' | 'missing' | 'broken'; offers: PageOffer[]; brand?: string; gtin?: string; mpn?: string
  imagesWithoutAlt: number; images: number
  /** File name of each image on the page, and whether any copy of it has alt text. */
  alts?: Record<string, boolean>
  /** Found anywhere on the page, footer included. */
  hasProp65?: boolean; hasFdaDisclaimer?: boolean
}
export type Product = {
  id: string; title: string; url: string; description?: string; brand?: string; category?: string; tags: string[]
  images?: Image[]; optionNames: string[]; variants: Variant[]; currency?: string; published?: boolean
  attributes?: Record<string, string>; page?: Page
}
export type Category = { name: string; url?: string; count: number }
export type Catalog = { platform: string; source: 'link' | 'csv'; products: Product[]; categories?: Category[]; orphans?: { sku: string; parent: string }[]; total: number; totalIsMinimum?: boolean }

export type Industry = 'tires' | 'auto' | 'supplements' | 'apparel' | 'furniture' | 'other'
export type Focus = 'data' | 'rules' | 'both'
export type Side = 'data' | 'rule' | 'both'
export type Level = 'high' | 'medium' | 'low' | 'blocker' | 'risk'
export type Finding = { product: string; url?: string; sku?: string; saw: string; fix: string; level?: Level }
export type Recall = { id: string; date: string; title: string; text: string; url: string; source: 'NHTSA' | 'CPSC' }
export type Context = { catalog: Catalog; products: Product[]; industry: Industry; google: boolean; recalls?: Recall[] }
export type RuleResult = { checked: number; findings: Finding[] } | { skipped: string }
export type RuleReport = {
  code: string; name: string; side: Side; level: Level; why?: string; source?: { label: string; url: string }
  checked: number; failed: number; findings: Finding[]; skipped?: string
}
export type Report = {
  id: string; tool: number; store: string; host: string; platform: string; source: 'link' | 'csv'; industry: Industry; focus: Focus; google: boolean
  createdAt: string; productsChecked: number; productsTotal: number; totalIsMinimum: boolean; pagesRead: number; pagesWanted: number
  score: number | null; grade: string | null; atRisk: number; blockers: number; rules: RuleReport[]
}
