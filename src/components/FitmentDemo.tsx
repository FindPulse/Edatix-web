'use client'

import { useState } from 'react'
import { eyebrow, panel, secondary } from './ui'

/** Illustrative vehicle lookup toggle from the Tires & Wheels page. */
export default function FitmentDemo() {
  const [matched, setMatched] = useState(false)
  return <div className={`${panel} max-w-3xl p-4 sm:p-5`}><p className={eyebrow}>Illustrative vehicle lookup</p><div className="mt-2 grid gap-2 sm:grid-cols-3">{[['Year', '2021'], ['Make', 'Subaru'], ['Model', 'Forester']].map(([label, value]) => <div key={label} className="rounded-md border border-line bg-paper p-3"><span className="block text-sm text-slate-500">{label}</span><strong>{value}</strong></div>)}</div><p aria-live="polite" className={`mt-3 rounded-md p-3 text-sm font-semibold ${matched ? 'bg-teal-50 text-teal-800' : 'bg-[#FCEAE8] text-[#8D2929]'}`}>{matched ? 'Compatible bolt pattern: 5×114.3. Other specifications still need validation.' : 'Match flagged: the sample wheel uses a 5×100 bolt pattern.'}</p><button type="button" aria-pressed={matched} className={`${secondary} mt-3`} onClick={() => setMatched(!matched)}>{matched ? 'Show flagged match' : 'Show corrected match'}</button></div>
}
