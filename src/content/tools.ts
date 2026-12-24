/** Wheel visualizer demo data (one calibrated car photo) — ported from the previous site. */
export type FitmentLevel = 'original' | 'plus-zero' | 'plus-one' | 'plus-two'
export type WheelOption = { id: string; brand: string; model: string; finish: string; diameter: number; width: number; offset: number; spokeStyle: '5-spoke' | 'multi-spoke' | 'mesh' | 'deep-dish'; imageSrc?: string; colors: { rim: string; rimAccent: string; tire: string } }

export const demoVehicle = {
  id: 'demo-sedan-2020',
  label: '2020 Demo Sedan — Sport',
  tireSizes: ['235/40R18', '225/45R17', '245/35R19', '255/30R20'],
  defaultTire: '235/40R18',
  boltPattern: '5×114.3',
  oemWheel: '18×8',
  imageSrc: '/tools/demo-vehicle.webp',
  imageAlt: 'Dark grey sedan in side profile, used for the wheel visualizer demo',
  // Wheel centres and diameters as % of the 16:9 (object-cover, centred) plate, calibrated on the side-profile demo-vehicle.webp.
  wheelSlots: { front: { x: 20.1, y: 62.2, size: 13.6 }, rear: { x: 75.4, y: 62.2, size: 13.6 } },
}

export const wheelCatalog: WheelOption[] = [
  { id: 'element-el006', brand: 'Element', model: 'EL006', finish: 'Black / Machined', diameter: 20, width: 8.5, offset: 35, spokeStyle: 'mesh', imageSrc: '/tools/element-el006-rim.jpg', colors: { rim: '#c5c9ce', rimAccent: '#1a1a1a', tire: '#0b0b0c' } },
  { id: 'eldorado-htx', brand: 'Eldorado', model: 'HTX Sport', finish: 'Silver Alloy', diameter: 18, width: 8, offset: 35, spokeStyle: '5-spoke', imageSrc: '/tools/eldorado-htx-sport-side.jpg', colors: { rim: '#a8adb3', rimAccent: '#6b7076', tire: '#0b0b0c' } },
  { id: 'chrome-mesh', brand: 'eDatix Demo', model: 'Mesh Chrome', finish: 'Brushed Aluminum', diameter: 19, width: 8.5, offset: 38, spokeStyle: 'mesh', colors: { rim: '#e8eaed', rimAccent: '#9a9aa3', tire: '#0b0b0c' } },
  { id: 'graphite-5', brand: 'eDatix Demo', model: '5-Spoke Graphite', finish: 'Satin Graphite', diameter: 18, width: 8, offset: 35, spokeStyle: '5-spoke', colors: { rim: '#4a4a50', rimAccent: '#c5c9ce', tire: '#0b0b0c' } },
  { id: 'deep-dish-black', brand: 'eDatix Demo', model: 'Deep Dish', finish: 'Gloss Black', diameter: 20, width: 9, offset: 25, spokeStyle: 'deep-dish', colors: { rim: '#1a1a1a', rimAccent: '#e8eaed', tire: '#0b0b0c' } },
  { id: 'multi-spoke-silver', brand: 'eDatix Demo', model: 'Multi-Spoke', finish: 'Polished Silver', diameter: 19, width: 8.5, offset: 40, spokeStyle: 'multi-spoke', colors: { rim: '#d4d8dc', rimAccent: '#8a8e94', tire: '#0b0b0c' } },
]

export const fitmentLevels: { id: FitmentLevel; label: string; note: string; diameterDelta: number }[] = [
  { id: 'original', label: 'Original', note: 'OEM diameter', diameterDelta: 0 },
  { id: 'plus-zero', label: 'Plus 0', note: 'Same diameter, different tire', diameterDelta: 0 },
  { id: 'plus-one', label: 'Plus 1', note: '+1″ wheel diameter', diameterDelta: 1 },
  { id: 'plus-two', label: 'Plus 2', note: '+2″ wheel diameter', diameterDelta: 2 },
]

/**
 * Fitment chatbot demo data: common US vehicles with their factory (OE) tire sizes and bolt pattern.
 * Sample data for demonstration only; production lookups use a licensed ACES / fitment source.
 */
export type DemoFitment = { id: string; year: number; make: string; model: string; keywords: string[]; boltPattern: string; tires: string[] }
export const fitmentVehicles: DemoFitment[] = [
  { id: 'camry-2021', year: 2021, make: 'Toyota', model: 'Camry', keywords: ['camry', 'toyota'], boltPattern: '5×114.3', tires: ['205/65R16', '215/55R17', '235/45R18', '235/40R19'] },
  { id: 'civic-2020', year: 2020, make: 'Honda', model: 'Civic', keywords: ['civic', 'honda'], boltPattern: '5×114.3', tires: ['215/55R16', '215/50R17', '235/40R18'] },
  { id: 'f150-2021', year: 2021, make: 'Ford', model: 'F-150', keywords: ['f150', 'f-150', 'ford'], boltPattern: '6×135', tires: ['245/70R17', '265/70R17', '275/65R18', '275/60R20'] },
  { id: 'forester-2021', year: 2021, make: 'Subaru', model: 'Forester', keywords: ['forester', 'subaru'], boltPattern: '5×114.3', tires: ['225/60R17', '225/55R18'] },
  { id: 'wrangler-2021', year: 2021, make: 'Jeep', model: 'Wrangler', keywords: ['wrangler', 'jeep', 'jl'], boltPattern: '5×127', tires: ['245/75R17', '255/70R18', '285/70R17'] },
  { id: 'model3-2021', year: 2021, make: 'Tesla', model: 'Model 3', keywords: ['model 3', 'model3', 'tesla'], boltPattern: '5×114.3', tires: ['235/45R18', '235/40R19'] },
]

/** Overall tire diameter in mm from a metric size like 235/45R18. */
export function tireDiameter(size: string) {
  const m = size.match(/(\d{3})\/(\d{2})Z?R(\d{2})/i)
  if (!m) return null
  const [, width, aspect, rim] = m.map(Number)
  return rim * 25.4 + 2 * width * (aspect / 100)
}
export function parseTireSize(text: string) {
  const m = text.toUpperCase().replace(/\s+/g, '').match(/(\d{3})\/(\d{2})Z?R(\d{2})/)
  return m ? `${m[1]}/${m[2]}R${m[3]}` : null
}
