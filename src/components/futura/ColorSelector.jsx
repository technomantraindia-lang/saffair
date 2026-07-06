import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const colors = [
  {
    name: 'Purely White',
    dotColor: '#ffffff',
    borderColor: '#e0e0e0',
    image: '/assets/products/playroom_white.png',
    labelLine1: 'Purely',
    labelLine2: 'White'
  },
  {
    name: 'Smoky Gray',
    dotColor: '#7d7f82',
    borderColor: 'transparent',
    image: '/assets/products/playroom_gray.png',
    labelLine1: 'Smoky',
    labelLine2: 'Gray'
  },
  {
    name: 'Natural Sand',
    dotColor: '#bdae9c',
    borderColor: 'transparent',
    image: '/assets/products/playroom_sand.png',
    labelLine1: 'Natural',
    labelLine2: 'Sand'
  },
  {
    name: 'Dark Moss',
    dotColor: '#4e5d53',
    borderColor: 'transparent',
    image: '/assets/products/playroom_moss.png',
    labelLine1: 'Dark',
    labelLine2: 'Moss'
  },
  {
    name: 'Twilight Blue',
    dotColor: '#4b5366',
    borderColor: 'transparent',
    image: '/assets/products/playroom_blue.png',
    labelLine1: 'Twilight',
    labelLine2: 'Blue'
  }
]

export default function ColorSelector() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section className="color-selector-section">
      {/* Background Images stacked with cross-fade opacity */}
      <AnimatePresence mode="wait">
        {colors.map((c, idx) => (
          idx === activeIdx && (
            <motion.div
              key={c.name}
              className="color-selector-bg active"
              style={{ backgroundImage: `url("${c.image}")` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          )
        ))}
      </AnimatePresence>
      
      {/* Dark overlay for rich contrast and text readability */}
      <motion.div 
        className="color-selector-overlay"
        animate={{ opacity: [0.5, 0.6, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Content Container */}
      <motion.div 
        className="color-selector-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Adjusted top offset / padding to avoid being cut off by the sticky header */}
        <motion.h2 
          className="color-selector-heading gradient-text"
          animate={{ textShadow: ['0 0 0px rgba(44, 236, 212, 0)', '0 0 30px rgba(44, 236, 212, 0.4)', '0 0 0px rgba(44, 236, 212, 0)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Five colors.
        </motion.h2>

        {/* Option Cards Row */}
        <div className="color-options-row">
          {colors.map((c, idx) => {
            const isActive = idx === activeIdx
            return (
              <motion.button
                key={c.name}
                className={`color-option-card glass-card-premium interactive-hover ${isActive ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select ${c.name} color`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -4 }}
                transition={isActive ? { 
                  delay: idx * 0.1, 
                  duration: 0.5,
                  boxShadow: { duration: 2, repeat: Infinity } 
                } : { delay: idx * 0.1, duration: 0.5 }}
                animate={isActive ? { 
                  scale: 1.08,
                  boxShadow: ['0 0 10px rgba(44, 236, 212, 0.3)', '0 0 20px rgba(44, 236, 212, 0.6)', '0 0 10px rgba(44, 236, 212, 0.3)']
                } : {}}
              >
                <motion.div 
                  className="color-card-dot"
                  style={{ 
                    backgroundColor: c.dotColor,
                    borderColor: c.borderColor || 'transparent'
                  }}
                  animate={isActive ? { 
                    scale: [1, 1.2, 1],
                    boxShadow: [`0 0 0px ${c.dotColor}`, `0 0 20px ${c.dotColor}`, `0 0 0px ${c.dotColor}`]
                  } : {}}
                  transition={isActive ? { duration: 2, repeat: Infinity } : {}}
                />
                <motion.div 
                  className="color-card-text"
                  animate={isActive ? { x: [0, 3, 0] } : {}}
                  transition={isActive ? { duration: 1.5, repeat: Infinity } : {}}
                >
                  <span className="color-text-line">{c.labelLine1}</span>
                  <span className="color-text-line">{c.labelLine2}</span>
                </motion.div>
              </motion.button>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
