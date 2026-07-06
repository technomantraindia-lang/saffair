import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CountUp } from '../ui/Reveal'
import { aqiData } from '../../data/futuraContent'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'filtration', label: 'Filtration' },
  { id: 'products', label: 'Products' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
]

export default function SideRail() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.35 },
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  return (
    <aside className="futura-side-rail" aria-label="Section navigation">
      <nav className="futura-side-dots">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`futura-side-dot ${active === s.id ? 'active' : ''}`}
            aria-label={s.label}
          />
        ))}
      </nav>

      <motion.div
        className="futura-side-aqi"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <span className="futura-side-aqi-label">Live AQI</span>
        <strong>
          <CountUp value={aqiData.value} />
        </strong>
        <span className="futura-side-aqi-status">{aqiData.status}</span>
      </motion.div>
    </aside>
  )
}
