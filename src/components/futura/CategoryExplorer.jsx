import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const categoryItems = [
  {
    id: 'air-purifiers',
    title: 'Air Purifiers',
    sub: 'For Home & Office',
    image: '/assets/products/pure-100.png',
  },
  {
    id: 'car-purifiers',
    title: 'Car Purifiers',
    sub: 'Clean Air, Every Mile',
    image: '/assets/products/drive-pure-33s.png',
  },
  {
    id: 'humidifiers',
    title: 'Humidifiers',
    sub: 'Comfort & Wellness',
    image: '/assets/products/mist-160.png',
  },
  {
    id: 'dehumidifiers',
    title: 'Dehumidifiers',
    sub: 'Perfect Air Balance',
    image: '/assets/products/dehumidifier.png',
  },
  {
    id: 'air-curtains',
    title: 'Air Curtains',
    sub: 'Clean Air Protection',
    image: '/assets/products/air-curtains.png',
  },
  {
    id: 'hand-dryers',
    title: 'Hand Dryers',
    sub: 'Hygiene Redefined',
    image: '/assets/products/hand-dryer.png',
  }
]

export default function CategoryExplorer() {
  return (
    <section className="futura-categories-section" id="solutions">
      <div className="section-inner futura-categories-inner">
        <div className="futura-category-layout">
          {/* Left Column - Copy and CTA */}
          <div className="category-left-col">
            <Reveal>
              <span className="category-eyebrow">OUR SOLUTIONS</span>
              <h2 className="category-section-title">Pure Air. Every Space.</h2>
              <p className="category-section-desc">
                From compact car purifiers to whole-room solutions, discover designed for every environment and every need.
              </p>
              <a href="#products" className="category-cta-btn">
                <span>Explore All Products</span>
                <span className="cta-arrow-circle" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </Reveal>
          </div>

          {/* Right Column - Horizontal category cards */}
          <div className="category-right-col">
            <div className="category-cards-grid">
              {categoryItems.map((cat, i) => (
                <motion.a
                  key={cat.id}
                  href={`#products-${cat.id}`}
                  className="category-card glass-card-premium interactive-hover"
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className="card-image-wrapper">
                    <img src={cat.image} alt={cat.title} loading="lazy" className="card-product-img" />
                  </div>
                  <div className="card-info">
                    <h3 className="card-title">{cat.title}</h3>
                    <p className="card-sub">{cat.sub}</p>
                  </div>
                  <div className="card-action-btn" aria-hidden="true">
                    <span className="card-arrow">&rarr;</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
