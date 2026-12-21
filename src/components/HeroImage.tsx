'use client'

import Image from 'next/image'
import { useState } from 'react'

/** Page hero photo with the Make fallback panel if the asset fails to load. */
export default function HeroImage({ src, alt, label, width = 720, height = 480 }: { src: string; alt: string; label: string; width?: number; height?: number }) {
  const [missing, setMissing] = useState(false)
  if (missing) return <div role="img" aria-label={alt} className="grid aspect-[3/2] place-content-center justify-items-center gap-3 bg-[radial-gradient(ellipse_at_center,#245444,#121A16)] px-5 text-center text-teal-400"><span className="text-sm text-white">{label}</span></div>
  return <Image src={src} alt={alt} width={width} height={height} preload sizes="(min-width: 768px) 50vw, 100vw" onError={() => setMissing(true)} className="aspect-[3/2] w-full object-cover"/>
}
