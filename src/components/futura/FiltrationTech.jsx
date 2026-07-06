import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const techItems = [
  {
    id: 1,
    title: 'Pre-Filter',
    desc: 'Captures large particles',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" d="M3 5h18M3 10h18M3 15h18M3 20h18" />
        <path strokeLinecap="round" d="M6 3v18M12 3v18M18 3v18" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'True HEPA Filter',
    desc: 'Removes 99.97% of fine particles',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18V6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2z" />
        <path strokeLinecap="round" d="M8 8h8M8 12h8M8 16h6" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Activated Carbon',
    desc: 'Eliminates odours & harmful gases',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.7 3.4 3.7.6-2.7 2.6.6 3.7-3.3-1.7-3.3 1.7.6-3.7-2.7-2.6 3.7-.6L12 3z" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Air Ionizer',
    desc: 'Refreshes and revitalizes air',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'Smart Air Sensor',
    desc: 'Monitors & auto-adjusts in real-time',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    )
  }
]

export default function FiltrationTech() {
  return (
    <section className="futura-filtration-section" id="filtration">
      <div className="section-inner futura-filtration-inner">
        <div className="filtration-layout">
          {/* Left Column - Copy and CTA */}
          <div className="filtration-left-col">
            <Reveal>
              <span className="filtration-eyebrow">BEYOND FILTRATION</span>
              <h2 className="filtration-title">Intelligent Technology. Healthier Living.</h2>
              <p className="filtration-desc">
                Our advanced multi-layer filtration removes pollutants, allergens, and harmful particles while smart sensors automatically adapt to your air quality.
              </p>
              <a href="#insights" className="filtration-cta-btn">
                <span>Discover Our Technology</span>
                <span className="cta-arrow-circle" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </Reveal>
          </div>

          {/* Center Column - 3D Render Graphic */}
          <div className="filtration-center-col">
            <motion.div
              className="filter-graphic-wrapper"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              animate={{ y: [0, -15, 0] }}
              customAnimationDuration={4}
            >
              <img
                src="/assets/filtration-layers.png"
                alt="Three-stage filter technology stack showing airflow filtration"
                loading="lazy"
                className="filter-layers-img product-image-float"
              />
            </motion.div>
          </div>

          {/* Right Column - Features List */}
          <div className="filtration-right-col">
            <div className="tech-features-list">
              {techItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="tech-feature-item glass-card-premium interactive-hover"
                  initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                >
                  <motion.span 
                    className="tech-icon neon-text" 
                    aria-hidden="true"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {item.icon}
                  </motion.span>
                  <div className="tech-info">
                    <h3 className="tech-title">{item.title}</h3>
                    <p className="tech-desc">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
