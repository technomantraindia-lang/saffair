import { products as catalogProducts } from './content'

export const productsHero = {
  breadcrumb: 'PAGE / PRODUCTS',
  title: 'Saffair Products',
  tagline: 'Cleaner Air. Smarter Living. Dynamic.',
  lead:
    'A complete air ecosystem - purifiers, humidifiers, car systems, and commercial solutions designed for every Indian space.',
  primaryCta: { label: 'Explore Products', href: '#product-grid' },
  secondaryCta: { label: 'Enquire Now', href: '/contact' },
  chips: ['Advanced Protection', 'Filter Replacement', 'Fragrance Ready'],
  image: '/assets/products/products-hero-display.png',
}

export const ecosystemItems = [
  {
    id: 'smart-air',
    title: 'Smart Air',
    desc: 'Sensors that read your space and auto-adjust purification in real time.',
  },
  {
    id: 'filter-grade',
    title: 'Filter Grade',
    desc: 'Multi-layer filtration engineered for fine particles, allergens, and odors.',
  },
  {
    id: 'fragrance',
    title: 'Fragrance',
    desc: 'Optional aroma support that pairs clean air with a calming atmosphere.',
  },
  {
    id: 'life-cycle',
    title: 'Life Cycle',
    desc: 'From install to filter refresh - built for long-term, easy ownership.',
  },
]

const cardExtras = {
  'drive-pure-33': {
    blurb: 'USB-powered cabin purifier for every commute.',
    tags: ['Car', '33 ft\u00B2', 'USB'],
  },
  'drive-pure-33s': {
    blurb: 'Solar-assisted Drive Pure with auto ignition start.',
    tags: ['Car', 'Solar', 'Auto'],
  },
  'mist-160': {
    blurb: 'Cool mist humidifier with calming scent support.',
    tags: ['Mist', '160 ft\u00B2', 'Aroma'],
  },
  'pure-100': {
    blurb: 'Compact purifier for desks, bedside, and small rooms.',
    tags: ['Pure', '100 ft\u00B2', 'Compact'],
  },
  'pure-430-v1': {
    blurb: 'Slim-body purifier with PM2.5 sensing for living rooms.',
    tags: ['Pure', '430 ft\u00B2', 'Sensor'],
  },
  'pure-430-v2': {
    blurb: 'Wall or floor mount flexibility with refined airflow control.',
    tags: ['Pure', '430 ft\u00B2', 'Mount'],
  },
  'vent-pure-500': {
    blurb: 'Ceiling-mount purification for open home and office zones.',
    tags: ['Vent', '500 ft\u00B2', 'HEPA+'],
  },
  'vent-pure-800': {
    blurb: 'Commercial-grade ceiling purification for larger spaces.',
    tags: ['Vent', '800 ft\u00B2', 'Pro'],
  },
}

const extraProducts = [
  {
    id: 'hand-dryer',
    name: 'SAFFAIR HAND DRYER',
    shortName: 'Hand Dryer',
    tagline: 'Fast Dry, Clean Hands',
    category: 'Hygiene',
    coverage: 'Washrooms',
    power: '-',
    highlight: 'Quick Dry',
    color: '#0D2A3A',
    image: '/assets/products/hand-dryer.png',
    imageAlt: '/assets/products/hand-dryer.png',
    blurb: 'Hygienic high-speed drying for washrooms and commercial spaces.',
    tags: ['Hygiene', 'Washroom', 'Commercial'],
  },
]

export const productCards = [
  ...catalogProducts.map((p) => ({
    ...p,
    ...(cardExtras[p.id] || {
      blurb: p.tagline,
      tags: [p.category.split(' ')[0], p.coverage, p.highlight.split(' ')[0]],
    }),
  })),
  ...extraProducts,
]

export const filterBarItems = [
  { id: 'room-size', label: 'Room Size' },
  { id: 'filter-grade', label: 'Filter Grade' },
  { id: 'fragrance', label: 'Fragrance' },
  { id: 'life-cycle', label: 'Life Cycle' },
  { id: 'usage', label: 'Usage' },
  { id: 'recommended', label: 'Recommended Space' },
]

export const midCta = {
  title: 'Find the right Saffair for your space.',
  primaryCta: { label: 'Compare Products', href: '/#compare' },
  secondaryCta: { label: 'Contact Saffair', href: '/contact' },
}

/** Per-product detail blocks used by FeaturedProductDetail */
export const productDetails = {
  'pure-430-v2': {
    overview:
      'Pure 430 V2 delivers refined airflow for medium living spaces with wall or floor mounting flexibility and smart sensing that keeps cabin air consistently clean.',
    features: [
      'PM2.5 air quality sensing',
      'Wall and floor mount options',
      'Quiet night mode operation',
      'Multi-layer filtration stack',
    ],
    technology: [
      'HEPA-grade particle capture',
      'Activated carbon odor control',
      'Smart auto fan boost',
      'Touch interface controls',
    ],
    applications: [
      'Living rooms',
      'Bedrooms',
      'Home offices',
      'Boutique retail spaces',
    ],
    specs: [
      { label: 'Coverage', value: '430 ft\u00B2' },
      { label: 'Power', value: '40W' },
      { label: 'Mount', value: 'Wall / Floor' },
      { label: 'Highlight', value: 'Smart Sensor' },
    ],
    image: '/assets/products/pure-430-v2-sensor.png',
  },
  'pure-430-v1': {
    overview:
      'Pure 430 V1 is a slim-body purifier built for everyday living rooms, pairing PM2.5 sensing with clean, quiet airflow.',
    features: [
      'PM2.5 sensor feedback',
      'Slim vertical silhouette',
      'Multi-speed fan control',
      'Easy filter access',
    ],
    technology: [
      'HEPA filtration',
      'Carbon odor layer',
      'Sensor-driven boost',
      'LED status indicators',
    ],
    applications: ['Living rooms', 'Bedrooms', 'Studios', 'Guest rooms'],
    specs: [
      { label: 'Coverage', value: '430 ft\u00B2' },
      { label: 'Power', value: '40W' },
      { label: 'Sensor', value: 'PM2.5' },
      { label: 'Form', value: 'Slim Body' },
    ],
    image: '/assets/products/pure-430-v1.png',
  },
  'pure-100': {
    overview:
      'Pure 100 brings focused purification to compact spaces - desks, bedside tables, and small rooms that need clean air close by.',
    features: [
      'Compact footprint',
      'Quiet daily operation',
      'Simple one-touch controls',
      'Portable placement',
    ],
    technology: [
      'Fine particle filtration',
      'Odor reduction layer',
      'Efficient low-watt motor',
      'Replaceable cartridge',
    ],
    applications: ['Desks', 'Bedside', 'Study nooks', 'Kids rooms'],
    specs: [
      { label: 'Coverage', value: '100 ft\u00B2' },
      { label: 'Power', value: '25W' },
      { label: 'Design', value: 'Compact' },
      { label: 'Use', value: 'Personal' },
    ],
    image: '/assets/products/pure-100.png',
  },
  'drive-pure-33': {
    overview:
      'Drive Pure 33 is a portable cabin shield that plugs into USB power and keeps vehicle air cleaner on every journey.',
    features: [
      'USB powered',
      'Compact cabin fit',
      'Auto fan response',
      'Travel-ready design',
    ],
    technology: [
      'Cabin AQI sensing',
      'Particle filtration',
      'Low 5W draw',
      'Plug-and-play setup',
    ],
    applications: ['Cars', 'Cabs', 'Daily commute', 'Shared rides'],
    specs: [
      { label: 'Coverage', value: '33 ft\u00B2' },
      { label: 'Power', value: '5W USB' },
      { label: 'Type', value: 'Portable' },
      { label: 'Highlight', value: 'USB' },
    ],
    image: '/assets/products/drive-pure-33-product.png',
  },
  'drive-pure-33s': {
    overview:
      'Drive Pure 33 S adds solar assist and auto ignition start so cabin purification begins the moment your journey does.',
    features: [
      'Solar assist charging',
      'Auto ignition start',
      'Cabin-sized footprint',
      'Low power draw',
    ],
    technology: [
      'Solar + USB hybrid',
      'Cabin air sensing',
      'Particle + odor filtration',
      'Auto boot with engine',
    ],
    applications: ['Cars', 'SUVs', 'Fleet vehicles', 'Sun-exposed parking'],
    specs: [
      { label: 'Coverage', value: '33 ft\u00B2' },
      { label: 'Power', value: '5W' },
      { label: 'Highlight', value: 'Solar + Auto' },
      { label: 'Type', value: 'Car' },
    ],
    image: '/assets/products/drive-pure-33s.png',
  },
  'mist-160': {
    overview:
      'Mist 160 V1 delivers cool mist and optional fragrance for calmer bedrooms and living spaces.',
    features: [
      '1.6L water tank',
      'Cool mist output',
      'Aroma tray support',
      'Quiet overnight use',
    ],
    technology: [
      'Ultrasonic misting',
      'Even humidity spread',
      'Fragrance-ready tray',
      'Auto shutoff safety',
    ],
    applications: ['Bedrooms', 'Living rooms', 'Yoga spaces', 'Nurseries'],
    specs: [
      { label: 'Coverage', value: '160 ft\u00B2' },
      { label: 'Power', value: '25W' },
      { label: 'Tank', value: '1.6L' },
      { label: 'Highlight', value: 'Aroma' },
    ],
    image: '/assets/products/mist-160-lifestyle.png',
  },
  'vent-pure-500': {
    overview:
      'Vent Pure 500 mounts into ceiling systems to purify open home and light commercial zones without floor clutter.',
    features: [
      'Ceiling mount form',
      'HEPA+ filtration',
      'Open-plan coverage',
      'Discrete installation',
    ],
    technology: [
      'HEPA+ particle capture',
      'Carbon odor control',
      'High-volume airflow',
      'Service-friendly access',
    ],
    applications: ['Open living', 'Offices', 'Clinics', 'Lobbies'],
    specs: [
      { label: 'Coverage', value: '500 ft\u00B2' },
      { label: 'Power', value: '45W' },
      { label: 'Mount', value: 'Ceiling' },
      { label: 'Filter', value: 'HEPA+' },
    ],
    image: '/assets/products/vent-pure-500.PNG',
  },
  'vent-pure-800': {
    overview:
      'Vent Pure 800 brings commercial-grade ceiling purification to larger floors and high-traffic interiors.',
    features: [
      'Commercial capacity',
      'Ceiling integration',
      'High airflow volume',
      'Serviceable design',
    ],
    technology: [
      'HEPA-grade stack',
      'Odor neutralization',
      'Stable continuous duty',
      'Wide-area distribution',
    ],
    applications: ['Showrooms', 'Co-working', 'Restaurants', 'Large offices'],
    specs: [
      { label: 'Coverage', value: '800 ft\u00B2' },
      { label: 'Power', value: '80W' },
      { label: 'Mount', value: 'Ceiling' },
      { label: 'Grade', value: 'Commercial' },
    ],
    image: '/assets/products/vent-pure-800.PNG',
  },
  'hand-dryer': {
    overview:
      'Saffair Hand Dryer delivers fast, hygienic drying for washrooms and commercial facilities.',
    features: [
      'High-speed airflow',
      'Hygienic no-touch use',
      'Compact wall form',
      'Commercial duty cycle',
    ],
    technology: [
      'High-velocity air jet',
      'Efficient heating element',
      'Sensor activation',
      'Durable housing',
    ],
    applications: ['Washrooms', 'Offices', 'Restaurants', 'Clinics'],
    specs: [
      { label: 'Focus', value: 'Drying' },
      { label: 'Type', value: 'Hygiene' },
      { label: 'Mount', value: 'Wall' },
      { label: 'Use', value: 'Commercial' },
    ],
    image: '/assets/products/hand-dryer.png',
  },
}

export const DEFAULT_FEATURED_ID = 'pure-430-v2'

export const sizingPanel = {
  title: 'Sizing Details, Grade & Cycle',
  image: '/assets/products/pure-430-v2-sensor.png',
  rows: [
    { label: 'Room sizes', value: '100 \u2013 800 ft\u00B2 across the range' },
    { label: 'Filter grades', value: 'HEPA / HEPA+ with carbon layer' },
    { label: 'Filter life', value: 'Typically 6\u201312 months by usage' },
    { label: 'Duty cycle', value: 'Daily continuous or sensor auto' },
  ],
}

export const howToPanel = {
  title: 'Fragrance, How to Use',
  image: '/assets/products/mist-160-lifestyle.png',
  steps: [
    { n: 1, title: 'Open', desc: 'Open the fill lid or aroma tray.' },
    { n: 2, title: 'Add water', desc: 'Fill with clean water to the marked line.' },
    { n: 3, title: 'Add aroma', desc: 'Place a few drops on the fragrance pad.' },
    { n: 4, title: 'Replace', desc: 'Close securely and start the mist cycle.' },
  ],
}

export const lifeCycleSteps = [
  { n: 1, title: 'Install', desc: 'Place or mount in the recommended zone.' },
  { n: 2, title: 'Purify', desc: 'Run daily or auto mode for clean airflow.' },
  { n: 3, title: 'Monitor', desc: 'Watch sensor cues and filter indicators.' },
  { n: 4, title: 'Replace', desc: 'Swap filters on the suggested cycle.' },
  { n: 5, title: 'Recycle', desc: 'Dispose of used media responsibly.' },
]

export const finalCta = {
  title: 'Breathe Better with Saffair.',
  lead: 'Talk to us about the right model for your home, car, or commercial space.',
  primaryCta: { label: 'Enquire Now', href: '/contact' },
  secondaryCta: { label: 'Buy / Contact', href: '/contact' },
  image: '/assets/products/playroom_sand.png',
}

export function getProductCard(id) {
  return productCards.find((p) => p.id === id) || productCards[0]
}

export function getProductDetail(id) {
  const detail = productDetails[id] || productDetails[DEFAULT_FEATURED_ID]
  const card = getProductCard(id) || getProductCard(DEFAULT_FEATURED_ID)
  return {
    id: card.id,
    name: card.shortName || card.name,
    fullName: card.name,
    tagline: card.tagline,
    ...detail,
    image: detail.image || card.image,
  }
}
