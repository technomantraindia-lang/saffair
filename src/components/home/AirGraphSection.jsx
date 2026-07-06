import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const POINTS = [
  { t: 0, aqi: 180 },
  { t: 1, aqi: 140 },
  { t: 2, aqi: 95 },
  { t: 3, aqi: 55 },
  { t: 4, aqi: 28 },
  { t: 5, aqi: 12 },
]

export default function AirGraphSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const pathD = POINTS.map((pt, i) => {
    const x = (i / (POINTS.length - 1)) * 100
    const y = 100 - (pt.aqi / 180) * 80
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
  }).join(' ')

  return (
    <section className="section-full mila-graph" id="performance">
      <div className="section-inner mila-graph-inner">
        <Reveal className="mila-graph-copy">
          <span className="section-eyebrow">Smart Performance</span>
          <h2>Watch your air quality improve.</h2>
          <p>
            PM2.5 sensors track pollution in real time. Auto mode ramps filtration
            when you need it and quiets down when you don&apos;t.
          </p>
          <ul className="mila-graph-legend">
            <li><span className="dot dot-bad" /> Before SAFFAIR</li>
            <li><span className="dot dot-good" /> With SAFFAIR</li>
          </ul>
        </Reveal>

        <div className="mila-graph-chart" ref={ref}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mila-graph-svg">
            <defs>
              <linearGradient id="aqiGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E8A03C" />
                <stop offset="50%" stopColor="#0E6E63" />
                <stop offset="100%" stopColor="#2cecd4" />
              </linearGradient>
            </defs>
            <motion.path
              d={pathD}
              fill="none"
              stroke="url(#aqiGrad)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="mila-graph-labels">
            <span>Hour 0</span>
            <span>Hour 6</span>
          </div>
        </div>
      </div>
    </section>
  )
}
