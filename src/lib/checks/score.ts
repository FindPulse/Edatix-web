import { RULES, toolLevel } from './rules'
import { TOOL_RULES } from './tools'
import type { Context, RuleReport } from './types'

export const gradeOf = (score: number) => score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 65 ? 'C' : score >= 50 ? 'D' : 'F'
export const googleDeadline = Date.UTC(2027, 0, 31)
/**
 * Runs one tool. The Consistency Score is the weighted average pass rate of the data checks; rule-only checks never
 * change it. Checks we could not run are left out, and with fewer than half of them there is no grade.
 */
export function runTool(tool: number, context: Context) {
  const now = Date.now(); const failing = new Set<string>(), blocked = new Set<string>(); let sum = 0, weight = 0, ran = 0, wanted = 0
  const rules: RuleReport[] = TOOL_RULES[tool].map(code => {
    const rule = RULES.find(r => r.code === code)!
    const isRule = rule.side !== 'data' && (!rule.google || context.google)
    const side = rule.side === 'both' && !isRule ? 'data' : rule.side
    const base = { code, name: rule.name, side, level: rule.side === 'rule' ? rule.ruleLevel! : toolLevel(rule), why: rule.note, source: isRule ? rule.source : undefined }
    let result: ReturnType<typeof rule.run>
    try { result = rule.side === 'rule' && !isRule ? { skipped: 'Applies to products listed on Google.' } : rule.run(context) } catch (error) { console.error('[check]', code, error); result = { skipped: 'This check could not run.' } }
    const scored = rule.side !== 'rule'
    // Only checks that should have worked count against the grade, not ones with nothing to look at.
    if (scored && !('skipped' in result && /^(Needs|Applies|No |Choose|This platform)/.test(result.skipped))) wanted++
    if ('skipped' in result) return { ...base, checked: 0, failed: 0, findings: [], skipped: result.skipped }
    const failed = Math.min(result.checked, new Set(result.findings.map(f => f.url || f.product)).size)
    if (scored && result.checked) { ran++; sum += rule.weight * (1 - failed / result.checked); weight += rule.weight }
    const findings = result.findings.map(f => ({ ...f, level: isRule ? f.level ?? rule.ruleLevel! : toolLevel(rule) }))
    // Image size is only a risk until Google starts enforcing it.
    if (code === 'MED-06' && now < googleDeadline) findings.forEach(f => { f.level = 'risk' })
    if (isRule && code !== 'SEO-11') for (const f of findings) { const key = (f.url || f.product); failing.add(key); if (f.level === 'blocker') blocked.add(key) }
    return { ...base, checked: result.checked, failed, findings }
  })
  const score = weight && ran >= 2 && ran >= wanted / 2 ? (sum < weight ? Math.min(99, Math.round(sum / weight * 100)) : 100) : null
  return { rules, score, grade: score === null ? null : gradeOf(score), atRisk: failing.size, blockers: blocked.size }
}
