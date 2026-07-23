import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const saffairProducts = [
  {
    id: 'pure-430-v2',
    name: 'Saffair Pure 430 V2',
    dimensions: '12.9 x 12.9 x 24.5',
    roomSize: '550 ft² @ 5ACH',
    style: 'Sleek, futuristic',
    formFactor: 'Slim & Space Saving',
    performance: 'Best in Class 🌟',
    image: '/assets/products/pure-430-v2-sensor.png'
  },
  {
    id: 'pure-100',
    name: 'Saffair Pure 100',
    dimensions: '10.2 x 10.2 x 18.5',
    roomSize: '350 ft² @ 5ACH',
    style: 'Modern, minimalist',
    formFactor: 'Compact Cylinder',
    performance: '92% High Efficiency',
    image: '/assets/products/pure-100.png'
  },
  {
    id: 'drive-pure-33',
    name: 'Saffair Drive Pure 33',
    dimensions: '6.8 x 6.8 x 2.8',
    roomSize: '80 ft² (Car cabin)',
    style: 'Ultra-portable',
    formFactor: 'Pocket-sized Disc',
    performance: 'Smart Travel Shield',
    image: '/assets/products/drive-pure-33.png'
  }
]

const competitors = [
  {
    id: 'coway-ap1512',
    name: 'Coway AirMega AP1512',
    dimensions: '9.8 x 16.8 x 18.3',
    roomSize: '350 ft² @ 5ACH',
    style: 'A washing machine',
    formFactor: '2.4x Bigger',
    performance: '54% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="15" y="25" width="70" height="75" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="62" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="62" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="62" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="50" cy="18" rx="10" ry="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'shark-hp302',
    name: 'Shark HP 302',
    dimensions: '13.2 x 13.2 x 22.5',
    roomSize: '279 ft² @ 5ACH',
    style: 'Diaper pail',
    formFactor: '1.8x Bigger',
    performance: '62% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="25" y="25" width="50" height="80" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M25 45h50M25 75h50" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="15" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="50" y1="20" x2="50" y2="25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'blueair-311',
    name: 'Blueair Blue 311i+ Max',
    dimensions: '12.5 x 12.5 x 19.0',
    roomSize: '375 ft² @ 5ACH',
    style: 'Uh... R2D2',
    formFactor: '1.9x Bigger',
    performance: '53% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="28" y="30" width="44" height="75" rx="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M28 65h44" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="45" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'coway-airmega',
    name: 'Coway Airmega',
    dimensions: '14.0 x 14.0 x 21.0',
    roomSize: '427 ft² @ 5ACH',
    style: "Grandma's nightstand",
    formFactor: '3.2x Bigger',
    performance: '65% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="20" y="25" width="60" height="70" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="28" y1="95" x2="28" y2="105" stroke="currentColor" strokeWidth="1.5" />
        <line x1="72" y1="95" x2="72" y2="105" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="45" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'winix-5500',
    name: 'Winix 5500',
    dimensions: '8.0 x 15.0 x 24.0',
    roomSize: '345 ft² @ 5ACH',
    style: 'Big ol\' box',
    formFactor: '2.3x Bigger',
    performance: '50% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="18" y="15" width="64" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="26" y="28" width="48" height="66" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="20" x2="82" y2="20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 'levoit-600s',
    name: 'Levoit Core 600S',
    dimensions: '12.3 x 12.3 x 23.6',
    roomSize: '615 ft² @ 5ACH',
    style: 'Trash can',
    formFactor: '2.8x Bigger',
    performance: '31% less CADR',
    svg: (
      <svg viewBox="0 0 100 120" className="competitor-sketch-svg">
        <rect x="26" y="18" width="48" height="86" rx="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="32" y="26" width="36" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M26 80h48" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  }
]

export default function ProductCompare() {
  const [selectedSaffairIdx, setSelectedSaffairIdx] = useState(0)
  const saffair = saffairProducts[selectedSaffairIdx]
  const scrollRef = useRef(null)

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const toggleProduct = () => {
    setSelectedSaffairIdx((prev) => (prev + 1) % saffairProducts.length)
  }

  return (
    <section className="futura-compare-section" id="compare">
      <div className="section-inner">
        <Reveal>
          <span className="compare-eyebrow">SIZE & PERFORMANCE COMPARISON</span>
          <h2 className="compare-section-title">Designed for Real Homes. Not Lab Tests.</h2>
        </Reveal>

        <div className="compare-container">
          {/* Left Labels Column */}
          <div className="compare-labels-col">
            <div className="label-spacer" />
            <div className="compare-label">Dimensions (in)</div>
            <div className="compare-label">Optimal Room Size</div>
            <div className="compare-label">Design Personality</div>
            <div className="compare-label">Form Factor vs Saffair</div>
            <div className="compare-label">Performance Ratio</div>
          </div>

          {/* Highlighted Saffair Card */}
          <motion.div 
            className="compare-saffair-card glass-card-premium"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
          >
            <div className="compare-header">
              <span className="compare-to-label">Compare product</span>
              <motion.button 
                className="saffair-select-btn interactive-hover"
                onClick={toggleProduct}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{saffair.name}</span>
                <motion.svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  className="select-arrow-icon"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 8v4m0 0l-4-4m4 4l4-4" />
                </motion.svg>
              </motion.button>
            </div>

            <motion.div 
              className="saffair-card-image-wrapper"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src={saffair.image} alt={saffair.name} className="saffair-compare-img product-image-float" />
            </motion.div>

            <motion.div className="saffair-card-info">
              <div className="saffair-card-name">{saffair.name}</div>
              <div className="saffair-value highlight-value">
                <span className="mobile-label">Dimensions:</span> {saffair.dimensions}
              </div>
              <div className="saffair-value highlight-value">
                <span className="mobile-label">Room Size:</span> {saffair.roomSize}
              </div>
              <div className="saffair-value highlight-value">
                <span className="mobile-label">Design:</span> {saffair.style}
              </div>
              <div className="saffair-value highlight-value">
                <span className="mobile-label">Form Factor:</span> {saffair.formFactor}
              </div>
              <motion.div 
                className="saffair-value highlight-value-accent"
                animate={{ textShadow: ['0 0 0px rgba(44, 236, 212, 0)', '0 0 20px rgba(44, 236, 212, 0.5)', '0 0 0px rgba(44, 236, 212, 0)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="mobile-label">Performance:</span> {saffair.performance}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scrolling Competitor Cards */}
          <div className="compare-scroll-wrapper">
            <div className="compare-competitors-scroll" ref={scrollRef}>
              {competitors.map((comp) => (
                <motion.div 
                  key={comp.id} 
                  className="competitor-card glass-card-premium"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="competitor-graphic">
                    {comp.svg}
                  </div>
                  <div className="competitor-info">
                    <div className="competitor-name">{comp.name}</div>
                    <div className="competitor-value">
                      <span className="mobile-label">Dimensions:</span> {comp.dimensions}
                    </div>
                    <div className="competitor-value">
                      <span className="mobile-label">Room Size:</span> {comp.roomSize}
                    </div>
                    <div className="competitor-value">
                      <span className="mobile-label">Design:</span> {comp.style}
                    </div>
                    <div className="competitor-value font-weight-bold">
                      <span className="mobile-label">Form Factor:</span> {comp.formFactor}
                    </div>
                    <div className="competitor-value-red">
                      <span className="mobile-label">Performance:</span> {comp.performance}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="compare-nav-buttons">
          <button className="compare-nav-btn" onClick={() => handleScroll('left')} aria-label="Scroll left">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="compare-nav-btn" onClick={() => handleScroll('right')} aria-label="Scroll right">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
