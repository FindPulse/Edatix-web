'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { demoVehicle, fitmentLevels, wheelCatalog, type FitmentLevel, type WheelOption } from '@/content/tools'
import { track } from '../SiteProviders'
import { eyebrow, inputClass, panel } from '../ui'

function WheelRimSvg({ wheel, size = 120, className = '' }: { wheel: WheelOption; size?: number; className?: string }) {
  const { colors, spokeStyle } = wheel
  const c = 60
  const at = (r: number, deg: number) => [c + r * Math.cos(deg * Math.PI / 180), c + r * Math.sin(deg * Math.PI / 180)].map(n => Math.round(n * 100) / 100)
  const spokes = spokeStyle === '5-spoke'
    ? Array.from({ length: 5 }, (_, i) => { const [x, y] = at(38, -90 + i * 72); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke={colors.rimAccent} strokeWidth={10} strokeLinecap="round"/> })
    : spokeStyle === 'multi-spoke'
      ? Array.from({ length: 10 }, (_, i) => { const [x1, y1] = at(12, -90 + i * 36); const [x2, y2] = at(40, -90 + i * 36); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.rimAccent} strokeWidth={4} strokeLinecap="round"/> })
      : spokeStyle === 'mesh'
        ? [0, 45, 90, 135].map(angle => <ellipse key={angle} cx={c} cy={c} rx={38} ry={14} fill="none" stroke={colors.rimAccent} strokeWidth={3} transform={`rotate(${angle} ${c} ${c})`}/>)
        : <><circle cx={c} cy={c} r={44} fill="none" stroke={colors.rimAccent} strokeWidth={6}/>{Array.from({ length: 5 }, (_, i) => { const [x1, y1] = at(18, -90 + i * 72); const [x2, y2] = at(32, -90 + i * 72); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.rimAccent} strokeWidth={6} strokeLinecap="round"/> })}</>
  return <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
    <circle cx={c} cy={c} r={56} fill={colors.tire} stroke="#334155" strokeWidth={3}/>
    <circle cx={c} cy={c} r={56} fill="none" stroke="#475569" strokeWidth={8} strokeDasharray="4 6" opacity={0.5}/>
    <circle cx={c} cy={c} r={48} fill={colors.rim} stroke={colors.rimAccent} strokeWidth={2}/>
    {spokes}
    {Array.from({ length: 5 }, (_, i) => { const [x, y] = at(22, -90 + i * 72); return <circle key={i} cx={x} cy={y} r={3} fill="#0f172a" stroke={colors.rimAccent} strokeWidth={1}/> })}
    <circle cx={c} cy={c} r={10} fill="#0f172a" stroke={colors.rimAccent} strokeWidth={2}/><circle cx={c} cy={c} r={4} fill={colors.rimAccent}/>
  </svg>
}

function WheelThumb({ wheel, size }: { wheel: WheelOption; size: number }) {
  return wheel.imageSrc
    ? <span className="relative block shrink-0 overflow-hidden rounded-full bg-paper ring-1 ring-line" style={{ width: size, height: size }}><Image src={wheel.imageSrc} alt="" fill sizes={`${size}px`} className="object-cover"/></span>
    : <WheelRimSvg wheel={wheel} size={size}/>
}

function Overlay({ wheel, x, y, size }: { wheel: WheelOption; x: number; y: number; size: number }) {
  return <div aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0_4px_20px_rgba(0,0,0,.45)] ring-1 ring-black/40 transition-[width] duration-300" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, aspectRatio: '1' }}>
    {wheel.imageSrc ? <Image src={wheel.imageSrc} alt="" fill sizes="160px" className="scale-110 object-cover"/> : <div className="flex size-full items-center justify-center bg-ink-950"><WheelRimSvg wheel={wheel} className="size-full"/></div>}
  </div>
}

const valid = <T,>(value: string | null, list: T[], key: (item: T) => string, fallback: string) => value && list.some(item => key(item) === value) ? value : fallback

function Visualizer({ params }: { params: URLSearchParams }) {
  const [tireSize, setTireSize] = useState(() => valid(params.get('tiresize'), demoVehicle.tireSizes, s => s, demoVehicle.defaultTire))
  const [fitment, setFitment] = useState<FitmentLevel>(() => valid(params.get('fitmentlevel'), fitmentLevels, f => f.id, 'original') as FitmentLevel)
  const [wheelId, setWheelId] = useState(() => valid(params.get('wheel'), wheelCatalog, w => w.id, wheelCatalog[0].id))
  const wheel = wheelCatalog.find(w => w.id === wheelId) ?? wheelCatalog[0]
  const level = fitmentLevels.find(f => f.id === fitment) ?? fitmentLevels[0]
  const displayDiameter = wheel.diameter + level.diameterDelta
  const scale = 0.92 + (displayDiameter - 17) * 0.035
  const { front, rear } = demoVehicle.wheelSlots

  // Keep the selection shareable in the URL (same parameters as the previous site).
  useEffect(() => {
    const query = new URLSearchParams({ vehicle: demoVehicle.id, tiresize: tireSize, fitmentlevel: fitment, wheel: wheelId })
    window.history.replaceState(window.history.state, '', `${window.location.pathname}?${query}`)
  }, [tireSize, fitment, wheelId])

  return <div className="grid gap-5 lg:grid-cols-[minmax(0,.85fr)_minmax(0,2fr)]">
    <div className="grid content-start gap-3">
      <div className={`${panel} p-4`}><p className={eyebrow}>01 · Vehicle</p><p className="mt-2 font-display text-lg font-bold">{demoVehicle.label}</p><p className="mt-1 font-mono text-sm text-slate-500">{demoVehicle.boltPattern} · OEM {demoVehicle.oemWheel}</p><p className="mt-2 text-sm text-slate-500">One calibrated demo photo. Production visualizers load licensed vehicle photography by year, make and model.</p></div>
      <div className={`${panel} grid gap-3 p-4`}><p className={eyebrow}>02 · Tire & fitment</p>
        <label className="grid gap-1 text-sm font-semibold">Tire size<select className={inputClass} value={tireSize} onChange={e => setTireSize(e.target.value)}>{demoVehicle.tireSizes.map(size => <option key={size}>{size}</option>)}</select></label>
        <fieldset><legend className="mb-1 text-sm font-semibold">Fitment level</legend><div className="grid grid-cols-2 gap-2">{fitmentLevels.map(f => <button key={f.id} type="button" aria-pressed={fitment === f.id} onClick={() => setFitment(f.id)} className={`min-h-11 rounded-md border px-3 text-left text-sm ${fitment === f.id ? 'border-teal-700 bg-teal-50 font-semibold text-teal-800' : 'border-line hover:border-[#83B6A5] hover:bg-[#F0FAF6]'}`}>{f.label}</button>)}</div><p className="mt-1.5 text-sm text-slate-500">{level.note}</p></fieldset>
      </div>
      <div className={`${panel} p-4`}><p className={eyebrow}>03 · Choose a wheel</p><div className="mt-3 grid grid-cols-2 gap-2">{wheelCatalog.map(w => <button key={w.id} type="button" aria-pressed={wheelId === w.id} onClick={() => { setWheelId(w.id); track('visualizer_wheel_select', { wheel: w.id }) }} className={`flex min-w-0 flex-col items-center gap-1.5 rounded-lg border p-2.5 text-center ${wheelId === w.id ? 'border-teal-700 bg-teal-50' : 'border-line hover:border-[#83B6A5] hover:bg-[#F0FAF6]'}`}><WheelThumb wheel={w} size={52}/><span className="w-full truncate text-sm font-semibold">{w.brand} {w.model}</span><span className="w-full truncate font-mono text-xs text-slate-500">{w.diameter}×{w.width} ET{w.offset}</span></button>)}</div></div>
    </div>
    <div className="min-w-0 self-start overflow-hidden rounded-[20px] border border-[#4B6558] bg-ink-950 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4B6558] px-4 py-3"><p className="font-mono text-xs tracking-wider text-teal-400 uppercase">Live preview · demo</p><div className="flex flex-wrap gap-1.5 font-mono text-xs">{[['Bolt', demoVehicle.boltPattern], ['OEM', demoVehicle.oemWheel], ['Display', `${displayDiameter}″`]].map(([label, value]) => <span key={label} className="rounded-sm border border-[#4B6558] px-2 py-1"><span className="text-[#C6CEC8]">{label} </span>{value}</span>)}</div></div>
      <div className="relative aspect-video w-full bg-ink-900">
        <Image src={demoVehicle.imageSrc} alt={demoVehicle.imageAlt} fill preload sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover object-center"/>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-ink-950/20"/>
        <Overlay wheel={wheel} x={front.x} y={front.y} size={front.size * scale}/><Overlay wheel={wheel} x={rear.x} y={rear.y} size={rear.size * scale}/>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-[#4B6558] px-4 py-3"><WheelThumb wheel={wheel} size={48}/><div className="min-w-0 flex-1"><p className="font-semibold" aria-live="polite">{wheel.brand} {wheel.model}</p><p className="font-mono text-sm text-[#D5DCD6]">{wheel.finish} · {wheel.diameter}×{wheel.width} · ET{wheel.offset}</p></div><div className="flex flex-wrap gap-1.5 font-mono text-xs"><span className="rounded-sm border border-[#4B6558] px-2 py-1">Tire {tireSize}</span><span className="rounded-sm border border-teal-400 px-2 py-1 text-teal-400">{level.label}</span></div></div>
    </div>
  </div>
}

function WithParams() {
  const params = useSearchParams()
  return <Visualizer params={new URLSearchParams(params.toString())}/>
}

/** One-car wheel visualizer demo. Accepts ?tiresize=&fitmentlevel=&wheel= (shareable links from the previous site keep working). */
export default function WheelVisualizer() {
  return <Suspense fallback={<Visualizer params={new URLSearchParams()}/>}><WithParams/></Suspense>
}
