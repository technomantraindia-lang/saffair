import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { products } from '../../data/content'

export default function ProductGallerySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header center"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Product Gallery</span>
          <h2 className="section-title">
            Engineered beauty.
            <br />
            <em>Built for real spaces.</em>
          </h2>
        </motion.div>
      </div>

      <div className="gallery-marquee-wrap">
        <div className="gallery-marquee">
          {[...products, ...products].map((p, i) => (
            <article key={`${p.id}-${i}`} className="gallery-card">
              <div className="gallery-card-img">
                <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
              </div>
              <div className="gallery-card-meta">
                <span className="gallery-cat">{p.category}</span>
                <h3>{p.shortName}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="gallery-bento">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              className={`bento-card bento-card--${(i % 3) + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              style={{ '--accent': p.color }}
            >
              <div className="bento-img-wrap">
                <img src={p.imageAlt || p.image} alt={p.name} loading="lazy" decoding="async" />
              </div>
              <div className="bento-body">
                <span>{p.category}</span>
                <h3>{p.shortName}</h3>
                <p>{p.tagline}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
