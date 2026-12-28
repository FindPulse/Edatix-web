export const decode = (s: string) => s
  .replace(/&#(\d+);/g, (_, n) => safeChar(Number(n))).replace(/&#x([\da-f]+);/gi, (_, n) => safeChar(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;|&rsquo;|&lsquo;/g, '\'').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&ndash;/g, '–').replace(/&amp;/g, '&')
const safeChar = (n: number) => { try { return String.fromCodePoint(n) } catch { return '' } }
export const stripHtml = (html: string) => decode(html.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim()
export const plain = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '')
export const words = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(Boolean)
export const median = (n: number[]) => { const s = [...n].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2 }
export function groupBy<T>(items: T[], key: (item: T) => string | undefined) {
  const map = new Map<string, T[]>()
  for (const item of items) { const k = key(item); if (k === undefined) continue; const list = map.get(k); if (list) list.push(item); else map.set(k, [item]) }
  return map
}
/** Most frequent value; ties go to the first one seen. */
export function mostCommon(values: string[]) { let best = '', n = 0; for (const [value, list] of groupBy(values, v => v)) if (list.length > n) { best = value; n = list.length } return best }
export const money = (n: number, currency?: string) => `${currency && currency !== 'USD' ? `${currency} ` : '$'}${n.toFixed(2)}`

/** GTIN-8/12/13/14 length and check digit. */
export function validGtin(raw: string) {
  const code = raw.replace(/[\s-]/g, '')
  if (!/^(\d{8}|\d{12,14})$/.test(code) || /^0+$/.test(code)) return false
  const digits = [...code].map(Number); const check = digits.pop()!
  const sum = digits.reverse().reduce((t, d, i) => t + d * (i % 2 === 0 ? 3 : 1), 0)
  return (10 - sum % 10) % 10 === check
}

const SIZES: Record<string, string> = { xxsmall: 'XXS', '2xsmall': 'XXS', '2xs': 'XXS', xxs: 'XXS', extrasmall: 'XS', xsmall: 'XS', xs: 'XS', small: 'S', sm: 'S', s: 'S', medium: 'M', med: 'M', md: 'M', m: 'M', large: 'L', lg: 'L', lrg: 'L', l: 'L', extralarge: 'XL', xlarge: 'XL', xlrg: 'XL', xl: 'XL', xxlarge: '2XL', '2xlarge': '2XL', xxl: '2XL', '2xl': '2XL', xxxlarge: '3XL', '3xlarge': '3XL', xxxl: '3XL', '3xl': '3XL', '4xlarge': '4XL', xxxxl: '4XL', '4xl': '4XL', onesize: 'One Size', os: 'One Size', onesizefitsall: 'One Size', osfa: 'One Size', osfm: 'One Size' }
/** Letter sizes only. Numeric sizes return undefined: 8 and 8.0 may belong to different size systems. */
export const canonicalSize = (value: string) => SIZES[plain(value)]
const COLOR_WORDS: Record<string, string> = { grey: 'gray', blk: 'black', wht: 'white', gry: 'gray', gunmetal: 'gunmetal', multicolour: 'multicolor' }
export const colorKey = (value: string) => words(value.replace(/&/g, ' ').replace(/\band\b/gi, ' ')).map(w => COLOR_WORDS[w] ?? w).join(' ')
const UNITS: [RegExp, string, string][] = [
  [/^(?:"|″|''|in\.?|inch|inches|-inch|-in)$/i, 'in', 'inch'], [/^(?:cm|cms|centimeters?|centimetres?)$/i, 'cm', 'cm'], [/^(?:mm|millimeters?|millimetres?)$/i, 'mm', 'mm'],
  [/^(?:'|ft\.?|feet|foot)$/i, 'ft', 'ft'], [/^(?:lbs?\.?|pounds?)$/i, 'lb', 'lb'], [/^(?:kgs?|kilograms?|kilos?)$/i, 'kg', 'kg'], [/^(?:oz\.?|ounces?)$/i, 'oz', 'oz'], [/^(?:g|gr|gm|grams?)$/i, 'g', 'g'], [/^(?:ml|milliliters?|millilitres?)$/i, 'ml', 'ml'], [/^(?:l|liters?|litres?)$/i, 'l', 'l'],
]
/** The unit as written, and the unit it means, for values such as 20", 20 in, 20-inch or 51cm. */
export function unitOf(value: string) {
  const m = value.trim().match(/\d\s*(-inch|-in|"|″|''|'|[a-z]+\.?)(?![a-z0-9])/i)
  if (!m) return undefined
  const unit = UNITS.find(([re]) => re.test(m[1]))
  return unit && { written: m[1].toLowerCase(), unit: unit[1] }
}
export const isColorName = (n: string) => /colou?r|finish/i.test(n)
export const isSizeName = (n: string) => /\bsize\b/i.test(n)
