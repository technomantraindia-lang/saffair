import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { productsHero } from '../../data/productPageContent'

export default function ProductsHero() {
  return (
    <section className="pp-hero">
      <div className="pp-hero-glow" aria-hidden="true" />
      <div className="section-inner pp-hero-inner">
        <div className="pp-hero-copy">
          <Reveal>
            <p className="pp-breadcrumb">{productsHero.breadcrumb}</p>
            <h1 className="pp-hero-title">{productsHero.title}</h1>
            <p className="pp-hero-tagline">{productsHero.tagline}</p>
            <p className="pp-hero-lead">{productsHero.lead}</p>

            <div className="pp-hero-actions">
              <a href={productsHero.primaryCta.href} className="pp-btn pp-btn-primary">
                {productsHero.primaryCta.label}
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a href={productsHero.secondaryCta.href} className="pp-btn pp-btn-ghost">
                {productsHero.secondaryCta.label}
              </a>
            </div>

            <div className="pp-hero-chips">
              {productsHero.chips.map((chip, i) => (
                <motion.span
                  key={chip}
                  className="pp-chip"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="pp-hero-visual">
          <div className="pp-hero-frame">
            <img
              src={productsHero.image}
              alt="Saffair products in a living space"
              className="pp-hero-img"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
