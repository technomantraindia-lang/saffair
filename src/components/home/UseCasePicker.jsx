import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCases, getProduct } from '../../data/content'

export default function UseCasePicker() {
  const [active, setActive] = useState(useCases[0].productId)
  const product = getProduct(active)

  return (
    <section className="section-full mila-usecases" id="shop">
      <div className="section-inner">
        <div className="mila-usecases-head">
          <h2>Find your SAFFAIR.</h2>
          <p>Every space deserves clean air. Pick your match.</p>
        </div>

        <div className="mila-usecases-row">
          {useCases.map((uc) => {
            const p = getProduct(uc.productId)
            if (!p) return null
            return (
              <button
                key={uc.id}
                type="button"
                className={`mila-usecase ${active === uc.productId ? 'active' : ''}`}
                onClick={() => setActive(uc.productId)}
              >
                <span className="mila-usecase-img">
                  <img src={p.image} alt={p.shortName} loading="lazy" decoding="async" />
                </span>
                <span className="mila-usecase-label">{uc.label}</span>
                <span className="mila-usecase-sub">{uc.sub}</span>
              </button>
            )
          })}
        </div>

        {product && (
          <motion.div
            key={product.id}
            className="mila-usecase-preview"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <img src={product.imageAlt || product.image} alt={product.name} loading="lazy" />
            <div>
              <h3>{product.name}</h3>
              <p>{product.tagline}</p>
              <a href="#products" className="btn btn-dark btn-sm">View Details</a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
