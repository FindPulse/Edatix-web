/** Minimal robots.txt: longest matching rule wins, * and $ supported, our own group before the * group. */
export function parseRobots(text: string, agent = 'edatixcheck') {
  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = []
  const sitemaps: string[] = []
  let open = false
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim(); const i = line.indexOf(':'); if (i < 0) continue
    const key = line.slice(0, i).trim().toLowerCase(); const value = line.slice(i + 1).trim()
    if (key === 'sitemap') sitemaps.push(value)
    else if (key === 'user-agent') { if (!open) groups.push({ agents: [], rules: [] }); groups.at(-1)!.agents.push(value.toLowerCase()); open = true }
    else if ((key === 'allow' || key === 'disallow') && groups.length) { open = false; if (value && value.length < 300 && (value.match(/\*/g)?.length ?? 0) < 6) groups.at(-1)!.rules.push({ allow: key === 'allow', path: value }) }
    else open = false
  }
  const own = groups.filter(g => g.agents.some(a => a !== '*' && agent.includes(a) && a))
  const rules = (own.length ? own : groups.filter(g => g.agents.includes('*'))).flatMap(g => g.rules)
    .map(r => ({ ...r, re: new RegExp(`^${r.path.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*+/g, '.*').replace(/\$$/, '\u0000').replace(/\$/g, '\\$').replace('\u0000', '$')}`) }))
  return { sitemaps, allowed: (path: string) => { let best: (typeof rules)[number] | undefined; for (const r of rules) if (r.re.test(path) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r; return best?.allow ?? true } }
}
