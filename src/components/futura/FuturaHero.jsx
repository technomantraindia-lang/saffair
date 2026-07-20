import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { heroSlides } from '../../data/content'

const SLIDE_MS = 7000

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function FuturaHero() {
  const [active, setActive] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const reduced = useReducedMotion()
  const slide = heroSlides[active]

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="futura-hero" id="home" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <img
        className="futura-hero-image-bg"
        src="/assets/home/hero-lifestyle.jpg"
        alt=""
        aria-hidden="true"
      />
      <video
        className="futura-hero-video-bg"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/assets/video/make_the_erase_the_words_and_l.mp4" type="video/mp4" />
      </video>
      
      {/* Premium Dark Gradient Overlay with Animation */}
      <motion.div 
        className="futura-hero-overlay"
        animate={{
          opacity: isHovered ? 0.8 : 0.85,
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div 
        className="futura-hero-inner section-inner"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="futura-hero-copy">
          <motion.span
            className="futura-eyebrow neon-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Pure Air. Limitless Life.
          </motion.span>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: reduced ? 0 : 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1 className="futura-hero-title gradient-text">
                {slide.title.replace('\n', ' ')}
              </h1>
              <p className="futura-hero-lead">{slide.subtitle}</p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="futura-hero-cta"
            variants={itemVariants}
          >
            <motion.a 
              href="#products" 
              className="futura-btn futura-btn-primary btn-pulse-glow interactive-hover"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Now
              <motion.span 
                aria-hidden="true"
                animate={isHovered ? { x: [0, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
              >
                &rarr;
              </motion.span>
            </motion.a>
          </motion.div>

          <div className="futura-hero-cards">
            <motion.div
              className="futura-glass-card glass-card-premium interactive-hover"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <span className="futura-pulse-dot" />
              Live Air Quality
              <small>AQI improving</small>
            </motion.div>
            <motion.div
              className="futura-glass-card glass-card-premium interactive-hover"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 }}
              whileHover={{ y: -8 }}
            >
              Auto Mode
              <small>AI Active</small>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="futura-hero-slide-indicator interactive-hover"
        animate={{ opacity: isHovered ? 0.8 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span>{String(active + 1).padStart(2, '0')}</span>
        <span className="futura-slide-sep">-</span>
        <span>{String(heroSlides.length).padStart(2, '0')}</span>
      </motion.div>
    </section>
  )
}
