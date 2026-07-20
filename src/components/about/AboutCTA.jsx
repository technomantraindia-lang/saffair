import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

export default function AboutCTA() {
  return (
    <section className="about-cta">
      <div className="about-cta-glow" aria-hidden="true" />
      <div className="section-inner about-cta-inner">
        <Reveal className="about-cta-copy">
          <h2>
            Innovation Meets <span className="about-text-accent">Performance</span>
          </h2>
          <p>
            Explore the full Saffair range or talk to our team - cleaner air starts with the
            right solution for your space.
          </p>
          <div className="about-hero-actions">
            <a href="/#products" className="about-btn about-btn-primary">
              Explore Products
              <span className="about-btn-arrow">&rarr;</span>
            </a>
            <a href="/contact" className="about-btn about-btn-ghost">
              Contact Saffair
              <span className="about-btn-arrow">&rarr;</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="about-cta-visual" direction="left" delay={0.1}>
          <motion.img
            src="/assets/products/pure-430-v1.png"
            alt="SAFFAIR product"
            className="about-cta-product"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Reveal>
      </div>
    </section>
  )
}
