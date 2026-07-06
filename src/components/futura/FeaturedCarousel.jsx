import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { featuredProducts } from '../../data/futuraContent'

export default function FeaturedCarousel() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const max = featuredProducts.length

  const scroll = (dir) => {
    const next = (index + dir + max) % max
    setIndex(next)
    const card = trackRef.current?.children[next]
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  return (
    <section className="futura-featured" id="products">
      <div className="section-inner">
        <div className="futura-featured-head">
          <Reveal>
            <h2 className="futura-section-title">Loved by Millions</h2>
            <p className="futura-section-lead">Featured innovations from the SAFFAIR lineup</p>
          </Reveal>
          <div className="futura-carousel-nav">
            <motion.button 
              type="button" 
              onClick={() => scroll(-1)} 
              aria-label="Previous"
              className="interactive-hover btn-pulse-glow"
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(44, 236, 212, 0.2)' }}
              whileTap={{ scale: 0.9 }}
            >
              &larr;
            </motion.button>
            <motion.button 
              type="button" 
              onClick={() => scroll(1)} 
              aria-label="Next"
              className="interactive-hover btn-pulse-glow"
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(44, 236, 212, 0.2)' }}
              whileTap={{ scale: 0.9 }}
            >
              &rarr;
            </motion.button>
          </div>
        </div>

        <div className="futura-carousel-track" ref={trackRef}>
          {featuredProducts.map((p, i) => (
            <motion.article
              key={p.id}
              className={`futura-product-card glass-card-premium ${p.bestseller ? 'bestseller' : ''} ${i === index ? 'focused' : ''}`}
              onMouseEnter={() => setIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -12, scale: p.bestseller ? 1.04 : 1.02 }}
              animate={i === index ? { boxShadow: '0 0 30px rgba(44, 236, 212, 0.3)' } : { boxShadow: 'none' }}
            >
              {p.bestseller && (
                <motion.span 
                  className="futura-bestseller-tag neon-text"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Bestseller
                </motion.span>
              )}
              <motion.div 
                className="futura-product-img"
                animate={i === index ? { scale: 1.05 } : { scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <img src={p.image} alt={p.name} loading="lazy" className="product-image-float" />
              </motion.div>
              <motion.div className="futura-product-body">
                <span className="futura-product-cat">{p.category}</span>
                <h3>{p.shortName}</h3>
                <div className="futura-product-meta">
                  <span className="futura-product-price">{p.price}</span>
                  <span className="futura-product-rating">&#9733; {p.rating}</span>
                </div>
                <motion.button 
                  type="button" 
                  className="futura-product-add interactive-hover btn-pulse-glow"
                  aria-label="View product"
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  +
                </motion.button>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
