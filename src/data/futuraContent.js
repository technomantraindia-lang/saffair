import { products } from './content'

export const trustMetrics = [
  { id: 'filtration', value: 99.97, suffix: '%', label: 'Filtration Efficiency', icon: 'shield' },
  { id: 'customers', value: 20, suffix: 'M+', label: 'Happy Customers', icon: 'users' },
  { id: 'products', value: 8, suffix: '+', label: 'Product Range', icon: 'box' },
  { id: 'cities', value: 100, suffix: '+', label: 'Cities Covered', icon: 'map' },
  { id: 'rating', value: 4.9, suffix: '/5', label: 'Customer Rating', icon: 'star', decimals: 1 },
]

export const heroHud = [
  { label: '99.97% Filtration', sub: 'Medical-grade H13' },
  { label: 'Smart Sensing', sub: 'PM2.5 real-time' },
  { label: 'Auto Adapt', sub: 'AI-driven modes' },
  { label: 'Whisper Quiet', sub: 'Under 30dB' },
]

export const categories = [
  { id: 'purifiers', label: 'Air Purifiers', sub: 'Pure Series', productId: 'pure-430-v1', icon: 'purifier' },
  { id: 'car', label: 'Car Purifiers', sub: 'Drive Pure', productId: 'drive-pure-33s', icon: 'car' },
  { id: 'humidifier', label: 'Humidifiers', sub: 'Mist 160', productId: 'mist-160', icon: 'mist' },
  { id: 'ceiling', label: 'Ceiling Mount', sub: 'Vent Pure', productId: 'vent-pure-800', icon: 'ceiling' },
  { id: 'compact', label: 'Compact Purifiers', sub: 'Pure 100', productId: 'pure-100', icon: 'compact' },
  { id: 'commercial', label: 'Commercial', sub: 'Vent Pure 500', productId: 'vent-pure-500', icon: 'building' },
]

export const filterLayers = [
  { step: '01', title: 'Pre-Filter', desc: 'Traps hair, dust, and large particles' },
  { step: '02', title: 'HEPA H13', desc: 'Captures 99.97% of micro-particles' },
  { step: '03', title: 'Activated Carbon', desc: 'Neutralizes odors and VOCs' },
  { step: '04', title: 'Anion Layer', desc: 'Fresh, balanced air output' },
]

export const pollutants = [
  { id: 'dust', label: 'Dust', emoji: 'D' },
  { id: 'pollen', label: 'Pollen', emoji: 'P' },
  { id: 'bacteria', label: 'Bacteria', emoji: 'B' },
  { id: 'smoke', label: 'Smoke', emoji: 'S' },
  { id: 'dander', label: 'Pet Dander', emoji: 'A' },
]

export const techSpecs = [
  { label: 'HEPA H13', icon: 'hepa' },
  { label: 'AI Smart Sensor', icon: 'ai' },
  { label: 'Auto Mode', icon: 'auto' },
  { label: 'Sleep Mode', icon: 'sleep' },
  { label: 'CADR 320', icon: 'cadr' },
  { label: 'Low Noise', icon: 'quiet' },
]

export const certifications = ['CE', 'FCC', 'RoHS', 'BIS', 'ISO', 'REACH']

export const featuredProducts = products.map((p) => ({
  ...p,
  price: p.id.includes('vent') ? 'Enquire' : p.id.includes('drive') ? 'Rs 2,999' : 'Rs 12,999',
  rating: 4.8,
  bestseller: p.id === 'pure-430-v1',
}))

export const aqiData = {
  value: 28,
  status: 'Good',
  metrics: [
    { label: 'PM2.5', value: '12', unit: 'ug/m3' },
    { label: 'PM10', value: '18', unit: 'ug/m3' },
    { label: 'VOC', value: '0.3', unit: 'ppm' },
    { label: 'Humidity', value: '45', unit: '%' },
  ],
}

export const futuraTestimonial = {
  quote:
    'SAFFAIR transformed our clinic air quality. Patients notice the difference immediately - clean air without bulky floor units.',
  author: 'Dr. Ananya S.',
  role: 'Surat, Gujarat',
  rating: 5,
}
