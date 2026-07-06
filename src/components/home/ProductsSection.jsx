import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '../../data/content'

export default function ProductsSection() {
  const [active, setActive] = useState(products[0].id)
  const selected = products.find((p) => p.id === active) || products[0]

  return (
    <section className="section-full products-section" id="products">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-eyebrow">Product Lineup</span>
          <h2 className="section-title">
            The complete air
            <br />
            <em>ecosystem.</em>
          </h2>
          <p className="section-desc">
            From car cabins to commercial ceilings — every SAFFAIR product is
            designed for India&apos;s diverse air challenges.
          </p>
        </div>

        <div className="product-showcase">
          <div className="product-showcase-nav">
            {products.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`product-tab ${active === p.id ? 'active' : ''}`}
                onClick={() => setActive(p.id)}
              >
                <img src={p.image} alt="" loading="lazy" decoding="async" />
                <span>{p.shortName}</span>
              </button>
            ))}
          </div>

          <div className="product-showcase-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                className="product-showcase-panel"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                style={{ '--accent': selected.color }}
              >
                <div className="product-showcase-visual">
                  <div className="product-showcase-glow" />
                  <img
                    src={selected.image}
                    alt={selected.name}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="product-showcase-info">
                  <span className="product-showcase-cat">{selected.category}</span>
                  <h3>{selected.name}</h3>
                  <p className="product-showcase-tag">{selected.tagline}</p>

                  <div className="product-spec-grid">
                    <div><strong>{selected.coverage}</strong><span>Coverage</span></div>
                    <div><strong>{selected.power}</strong><span>Power</span></div>
                    <div><strong>{selected.highlight}</strong><span>Highlight</span></div>
                  </div>

                  <a href="#contact" className="btn btn-primary">Enquire Now</a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
