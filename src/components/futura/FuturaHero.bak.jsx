import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { heroHud } from '../../data/futuraContent'
import { heroSlides, getProduct } from '../../data/content'

const SLIDE_MS = 7000

export default function FuturaHero() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const slide = heroSlides[active]
  const product = getProduct(slide.productId)

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="futura-hero" id="home">
      <div className="futura-hero-inner section-inner">
        <div className="futura-hero-copy">
          <motion.span
            className="futura-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Pure Air. Limitless Life.
          </motion.span>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="futura-hero-title">
                {slide.title.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </h1>
              <p className="futura-hero-lead">{slide.subtitle}</p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="futura-hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a href="#products" className="futura-btn futura-btn-primary">
              Explore Products
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="#insights" className="futura-btn futura-btn-ghost">
              <span className="futura-play-icon" aria-hidden="true">&#9654;</span>
              Watch Film
            </a>
          </motion.div>

          <div className="futura-hero-cards">
            <motion.div
              className="futura-glass-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="futura-pulse-dot" />
              Live Air Quality
              <small>AQI improving</small>
            </motion.div>
            <motion.div
              className="futura-glass-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 }}
            >
              Auto Mode
              <small>AI Active</small>
            </motion.div>
          </div>
        </div>

        <div className="futura-hero-visual">
          <div className="futura-hud-rings" aria-hidden="true">
            <span className="futura-ring futura-ring-1" />
            <span className="futura-ring futura-ring-2" />
            <span className="futura-ring futura-ring-3" />
          </div>

          <AnimatePresence mode="wait">
            {product && (
              <motion.img
                key={product.id}
                src={product.image}
                alt={product.name}
                className="futura-hero-product"
                initial={{ opacity: 0, scale: 0.88, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </AnimatePresence>

          <motion.div
            className="futura-hero-badge"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            CADR 320 m3/h
          </motion.div>

          <div className="futura-hud-labels">
            {heroHud.map((h, i) => (
              <motion.div
                key={h.label}
                className="futura-hud-chip"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.12 }}
              >
                <strong>{h.label}</strong>
                <span>{h.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="futura-hero-slide-indicator">
        <span>{String(active + 1).padStart(2, '0')}</span>
        <span className="futura-slide-sep">-</span>
        <span>{String(heroSlides.length).padStart(2, '0')}</span>
      </div>
    </section>
  )
}
