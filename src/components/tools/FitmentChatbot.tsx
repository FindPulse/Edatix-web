'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { fitmentVehicles, parseTireSize, tireDiameter, type DemoFitment } from '@/content/tools'
import { track } from '../SiteProviders'
import { Icon, inputClass } from '../ui'

type Message = { from: 'bot' | 'you'; text: string; detail?: string[] }
type Chip = { label: string; action: () => void }

const vehicleName = (v: DemoFitment) => `${v.year} ${v.make} ${v.model}`
const welcome: Message = { from: 'bot', text: 'Hi! I can show the factory tire sizes and bolt pattern for a vehicle, or check whether a tire size is a close match. Which vehicle are you shopping for?' }

function findVehicle(text: string) {
  const query = text.toLowerCase()
  return fitmentVehicles.find(v => v.keywords.some(k => query.includes(k)))
}

/** Compare a tire size with the vehicle's OE sizes by overall diameter. */
function sizeAnswer(vehicle: DemoFitment, size: string): Message {
  if (vehicle.tires.includes(size)) return { from: 'bot', text: `Yes, ${size} is a factory (OE) size for the ${vehicleName(vehicle)}.`, detail: ['Confirm load index and speed rating match the door-jamb placard.'] }
  const diameter = tireDiameter(size)
  if (!diameter) return { from: 'bot', text: 'I couldn’t read that tire size. Try a format like 235/45R18.' }
  const sameRim = vehicle.tires.filter(t => t.endsWith(size.slice(-3)))
  const closest = vehicle.tires.map(t => ({ t, d: tireDiameter(t)! })).sort((a, b) => Math.abs(a.d - diameter) - Math.abs(b.d - diameter))[0]
  const diff = (diameter - closest.d) / closest.d * 100
  const within = Math.abs(diff) <= 3
  return {
    from: 'bot',
    text: `${size} isn’t a factory size for the ${vehicleName(vehicle)}. Its overall diameter is ${diff >= 0 ? '+' : ''}${diff.toFixed(1)}% vs the closest OE size (${closest.t}).`,
    detail: [
      within ? 'That’s within the ±3% range commonly used for plus-sizing, but wheel width, offset, load index and clearance still need checking.' : 'That’s outside the ±3% range commonly used for plus-sizing, so it’s not a recommended swap without a professional check.',
      sameRim.length ? `OE sizes on this rim diameter: ${sameRim.join(', ')}.` : `No OE size uses a ${size.slice(-2)}″ wheel on this vehicle.`,
    ],
  }
}

export default function FitmentChatbot() {
  const [messages, setMessages] = useState<Message[]>([welcome])
  const [vehicle, setVehicle] = useState<DemoFitment | null>(null)
  const [input, setInput] = useState('')
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' }) }, [messages])

  const say = (you: string, ...bot: Message[]) => setMessages(list => [...list, { from: 'you', text: you }, ...bot])
  const pick = (v: DemoFitment, typed?: string) => {
    setVehicle(v)
    track('chatbot_lookup', { vehicle: v.id })
    say(typed ?? vehicleName(v), { from: 'bot', text: `Here’s the factory fitment for the ${vehicleName(v)}:`, detail: [`Bolt pattern: ${v.boltPattern}`, `OE tire sizes: ${v.tires.join(', ')}`, 'Ask me about any tire size, e.g. “Will 245/40R19 fit?”'] })
  }
  const reset = () => { setVehicle(null); setMessages([welcome]) }

  const handle = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const found = findVehicle(trimmed)
    const size = parseTireSize(trimmed)
    if (found && found !== vehicle && !size) return pick(found, trimmed)
    const target = found ?? vehicle
    if (size && target) { if (found && found !== vehicle) setVehicle(found); return say(trimmed, sizeAnswer(target, size)) }
    if (size) return say(trimmed, { from: 'bot', text: `Which vehicle should I check ${size} against? Pick one below.` })
    say(trimmed, { from: 'bot', text: 'This demo knows six sample vehicles. Pick one below, or type a model like “Camry” or “F-150”.' })
  }

  const chips: Chip[] = vehicle
    ? [...vehicle.tires.slice(0, 2).map(t => ({ label: `Will ${t} fit?`, action: () => handle(`Will ${t} fit?`) })), { label: 'Try a plus-size', action: () => { const t = vehicle.tires.at(-1)!; const rim = Number(t.slice(-2)) + 1; const width = Number(t.slice(0, 3)) + 10; handle(`${width}/${Math.max(30, Number(t.slice(4, 6)) - 5)}R${rim}`) } }, { label: 'Another vehicle', action: reset }]
    : fitmentVehicles.map(v => ({ label: vehicleName(v), action: () => pick(v) }))

  return <div className="overflow-hidden rounded-[20px] border border-[#4B6558] bg-ink-950 text-white">
    <div className="flex items-center justify-between gap-2 border-b border-[#4B6558] px-4 py-3"><p className="font-mono text-xs tracking-wider text-teal-400 uppercase">eDatix fitment assistant · demo</p><button type="button" onClick={reset} className="inline-flex min-h-9 items-center rounded-md px-2 text-sm text-[#D5DCD6] hover:bg-white/10">Restart</button></div>
    <div ref={log} role="log" aria-live="polite" aria-label="Fitment chat" className="grid max-h-[420px] min-h-[300px] content-start gap-3 overflow-y-auto p-4">
      {messages.map((m, i) => <div key={i} className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === 'bot' ? 'justify-self-start border border-[#4B6558] bg-[#222A25]' : 'justify-self-end bg-teal-700'}`}><p>{m.text}</p>{m.detail && <ul className="mt-1.5 grid gap-1 font-mono text-xs text-[#D5DCD6]">{m.detail.map(d => <li key={d}>› {d}</li>)}</ul>}</div>)}
    </div>
    <div className="flex flex-wrap gap-2 border-t border-[#4B6558] px-4 pt-3">{chips.map(chip => <button key={chip.label} type="button" onClick={chip.action} className="min-h-9 rounded-full border border-[#4B6558] px-3 text-sm hover:border-teal-400 hover:text-teal-400">{chip.label}</button>)}</div>
    <form className="flex gap-2 p-4" onSubmit={e => { e.preventDefault(); handle(input); setInput('') }}><input value={input} onChange={e => setInput(e.target.value)} aria-label="Ask about a vehicle or tire size" placeholder="e.g. 2021 Camry, or will 245/40R19 fit?" className={`${inputClass} border-[#818C83] bg-ink-900 text-white placeholder:text-[#C6CEC8]`}/><button type="submit" aria-label="Send" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-amber-500 px-4 text-ink-950 hover:bg-amber-600"><Icon name="arrow" size={18}/></button></form>
    <p className="border-t border-[#4B6558] px-4 py-3 text-xs text-[#C6CEC8]">Sample OE data for six vehicles, for demonstration. Always confirm fitment with the vehicle manufacturer or a qualified installer. <Link href="/industries/tires-wheels/fitment-data/" className="text-teal-400 underline underline-offset-2">How we validate fitment data</Link></p>
  </div>
}
