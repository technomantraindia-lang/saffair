import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Reveal, TextReveal } from '../ui/Reveal'
import { habitSlides, getProduct } from '../../data/content'

const SLIDE_MS = 7000

export default function HabitsCarouselSection() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const slide = habitSlides[active]
  const product = getProduct(slide.productId)

  useEffect(() => {
    const t = setInterval(
      () => setActive((i) => (i + 1) % habitSlides.length),
      SLIDE_MS,
    )
    return () => clearInterval(t)
  }, [])

  return (
    <section className="section-full mila-habits">
      <div className="section-inner mila-habits-inner">
        <TextReveal
          text={'And she\'s quite the\nthoughtful houseguest.'}
          className="mila-habits-title"
        />
        <Reveal delay={0.2}>
          <p className="mila-habits-lead">
            SAFFAIR adapts to your schedule and habits. You will basically want her to stay forever.
          </p>
        </Reveal>

        <div className="mila-habits-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              className="mila-habits-slide"
              initial={{ opacity: 0, x: reduced ? 0 : 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduced ? 0 : -60 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mila-habits-copy">
                <h3>{slide.title}</h3>
                <p className="mila-habits-sub">{slide.subtitle}</p>
                <div className="mila-habits-stat">
                  <strong>{slide.stat}</strong>
                  <span>{slide.statLabel}</span>
                </div>
              </div>
              {product && (
                <div className="mila-habits-visual">
                  <img src={product.imageAlt || product.image} alt={product.name} loading="lazy" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mila-habits-dots">
            {habitSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`mila-dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <Reveal className="mila-habits-fact" delay={0.3}>
          <span className="mila-fun-fact">Fun Fact</span>
          <p>
            SAFFAIR auto mode boosts filtration by 35% and lowers peak noise exposure by 60%
            when you are nearby.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
