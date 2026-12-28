import { getReport } from '@/lib/server/reports'

export const dynamic = 'force-dynamic'
/** Text that a spreadsheet would run as a formula is kept as text. */
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const report = await getReport((await params).id)
  if (!report) return new Response('Not found', { status: 404 })
  const rows = [['Section', 'Check', 'Code', 'Level', 'Product', 'SKU', 'What we saw', 'Suggested fix', 'Link'], ...report.rules.flatMap(r => r.findings.map(f => [r.side === 'rule' ? 'Rules' : r.side === 'both' ? 'Clean data and rules' : 'Clean data', r.name, r.code, f.level ?? r.level, f.product, f.sku ?? '', f.saw, f.fix, f.url ?? '']))]
  return new Response(`\uFEFF${rows.map(r => r.map(cell).join(',')).join('\r\n')}\r\n`, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="edatix-fixes-${report.host}.csv"`, 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' } })
}
