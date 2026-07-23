import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { getProductDetail } from '../../data/productPageContent'

export default function FeaturedProductDetail({ productId }) {
  const product = getProductDetail(productId)

  return (
    <section className="pp-detail" id="product-detail">
      <div className="section-inner">
        <Reveal>
          <div className="pp-section-head">
            <p className="pp-breadcrumb">PRODUCT DETAIL</p>
            <h2>Featured product overview</h2>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            className="pp-detail-layout"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <div className="pp-detail-visual">
              <img src={product.image} alt={product.fullName} />
            </div>

            <div className="pp-detail-copy">
              <h3>{product.fullName}</h3>
              <p className="pp-detail-tagline">{product.tagline}</p>
              <p className="pp-detail-overview">{product.overview}</p>

              <div className="pp-detail-cols">
                <div>
                  <h4>Key Features</h4>
                  <ul>
                    {product.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Technology Used</h4>
                  <ul>
                    {product.technology.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Applications</h4>
                  <ul>
                    {product.applications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.08}>
          <div className="pp-specs-strip" role="table" aria-label="Product specifications">
            {product.specs.map((row) => (
              <div key={row.label} className="pp-spec-cell" role="row">
                <span className="pp-spec-label" role="columnheader">
                  {row.label}
                </span>
                <span className="pp-spec-value" role="cell">
                  {row.value}
                </span>
              </div>
            ))}
            <div className="pp-spec-cell pp-spec-cta" role="row">
              <span className="pp-spec-label">CTA</span>
              <a href="/contact" className="pp-view-link">
                Enquire Now <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
