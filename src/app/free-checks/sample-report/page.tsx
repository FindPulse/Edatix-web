import { PageAction, PageHero, PageSection, Report, TileGrid, eyebrow, issues } from '@/components/ui'
import { catalog, checkLinks, pageMeta, sampleReport } from '@/lib/site'

const intro = 'See what a merchant receives: an overall score, a breakdown of the catalog issues, and the order to tackle them. All sample counts and scores are illustrative.'
export const metadata = pageMeta(sampleReport.path, 'Sample catalog health report', intro)

export default function SampleReportPage() {
  const findings = [...issues.map(([, title, fix]) => [title, fix]), ['Missing product images', 'Attach a valid primary image.'], ['Duplicate SKU identifiers', 'Resolve the duplicates before export.'], ['Empty categories', 'Map to browsable categories.'], ['Missing GTINs', 'Confirm exact identifiers with the source.'], ['Inconsistent units', 'Choose a standard unit by field.'], ['Missing brand values', 'Restore verified manufacturer names.'], ['Broken image links', 'Replace or remove unavailable assets.']]
  return <>
    <PageHero label="Sample report / Fictional catalog" title="Northline Outfitters: catalog health report" intro={intro} actions={<PageAction item={catalog}>Get my free report</PageAction>}><Report value={64}/></PageHero>
    <PageSection label="01 — Breakdown" title="Five sample subscores." className="bg-white"><TileGrid columns="sm:grid-cols-2 lg:grid-cols-5" items={checkLinks.map((check, i) => [check.name, `${[62, 73, 54, 71, 60][i]} / 100 · illustrative`])}/></PageSection>
    <PageSection label="02 — Top findings" title="What to fix first." intro="Ranked example findings. A production report should show only issues that the check has evidence for."><ol className="max-w-4xl divide-y divide-line rounded-xl border border-line bg-white">{findings.map(([name, fix], i) => <li key={name} className="grid gap-1 px-4 py-3 sm:grid-cols-[2.5rem_1fr_1fr] sm:gap-3"><span className={eyebrow}>{String(i + 1).padStart(2, '0')}</span><strong className="text-sm">{name}</strong><span className="text-sm text-slate-500">{fix}</span></li>)}</ol></PageSection>
    <PageSection label="03 — Fix plan" title="Work through the issues in three passes." className="bg-teal-50"><TileGrid items={[['Restore selling accuracy', 'Correct availability and product identifiers.'], ['Normalize variants and categories', 'Make options and filters consistent.'], ['Fill content and media gaps', 'Repair image references and complete product fields.']]} columns="md:grid-cols-3"/></PageSection>
  </>
}
