import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import SparkleField from '../ui/SparkleField'
import { ScrollParallax } from '../ui/Reveal'
import { heroSlides, getProduct } from '../../data/content'

const SLIDE_MS = 6000

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const slide = heroSlides[active]
  const product = getProduct(slide.productId)
  const sideProducts = heroSlides
    .map((s) => getProduct(s.productId))
    .filter(Boolean)
    .slice(0, 3)

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="section-full mila-hero" id="home">
      <SparkleField />
      <div className="mila-hero-top">
        <div className="section-inner mila-hero-grid">
          <div className="mila-hero-side mila-hero-side--left">
            {sideProducts[0] && (
              <motion.div
                className="mila-hero-card mila-hero-card--sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <img src={sideProducts[0].image} alt="" loading="eager" decoding="async" />
                <span>{sideProducts[0].shortName}</span>
              </motion.div>
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                className="mila-hero-copy"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mila-hero-eyebrow">{slide.badge}</p>
                <h1 className="mila-hero-title">
                  {slide.title.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </h1>
                <p className="mila-hero-lead">{slide.subtitle}</p>
                <div className="mila-hero-cta">
                  <a href="#products" className="btn btn-dark">{slide.cta}</a>
                  <a href="#video" className="btn btn-outline-dark">Watch Film</a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mila-hero-center">
            <ScrollParallax offset={40} scale>
            <AnimatePresence mode="wait">
              {product && (
                <motion.figure
                  key={product.id}
                  className="mila-hero-figure"
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="mila-hero-product"
                    loading="eager"
                    decoding="async"
                  />
                </motion.figure>
              )}
            </AnimatePresence>
            {product && (
              <p className="mila-hero-product-name">{product.shortName}</p>
            )}
            </ScrollParallax>
          </div>

          <div className="mila-hero-side mila-hero-side--right">
            {sideProducts[1] && (
              <motion.div
                className="mila-hero-card mila-hero-card--sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <img src={sideProducts[1].imageAlt || sideProducts[1].image} alt="" loading="lazy" />
                <span>{sideProducts[1].shortName}</span>
              </motion.div>
            )}
            {sideProducts[2] && (
              <motion.div
                className="mila-hero-card mila-hero-card--accent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <strong>99.9%</strong>
                <span>Filtration efficiency</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="mila-hero-dots">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`mila-dot ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
