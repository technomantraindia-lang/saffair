import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-bg" aria-hidden="true">
        <motion.div
          className="cta-orb"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div className="container cta-inner">
        <Reveal>
          <h2 className="cta-title">
            Bring SAFFAIR
            <br />
            into your airspace.
          </h2>
          <p className="cta-desc">
            Every breath counts. Join thousands breathing cleaner, healthier air
            with India&apos;s complete air brand.
          </p>
          <div className="cta-buttons">
            <a href="#products" className="btn btn-primary btn-lg">
              Explore Products
            </a>
            <a href="/contact" className="btn btn-outline btn-lg">
              Contact Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
