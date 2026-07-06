import { motion } from 'framer-motion'

const features = [
  {
    id: 1,
    title: 'Advanced',
    sub: 'Filtration',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" strokeDasharray="3 3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v18M12 3v18M18 3v18" />
        <path strokeLinecap="round" d="M2 9c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
        <path strokeLinecap="round" d="M2 15c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'Smart',
    sub: 'Air Sensing',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        <path strokeLinecap="round" d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Whisper',
    sub: 'Quiet',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a4 4 0 010 7M17.5 6a7 7 0 010 12M11 5L6 9H2v6h4l5 4V5z" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Energy',
    sub: 'Efficient',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C12 2 4 10 4 14C4 18.4 7.6 22 12 22C16.4 22 20 18.4 20 14C20 10 12 2 12 2Z" />
        <path strokeLinecap="round" d="M12 7V17M12 12h5" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'Designed',
    sub: 'for India',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M12 22c4.4-1.1 8-5.5 8-10V5l-8-3-8 3v7c0 4.5 3.6 8.9 8 10Z" />
      </svg>
    )
  }
]

export default function FeaturesBar() {
  return (
    <section className="futura-features-bar" aria-label="Key features highlight">
      <div className="section-inner futura-features-bar-inner">
        <div className="features-container">
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              className="feature-item glass-card-premium interactive-hover"
              initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.03 }}
            >
              <motion.span 
                className="feature-icon neon-text"
                aria-hidden="true"
                animate={{ 
                  textShadow: ['0 0 5px rgba(44, 236, 212, 0.5)', '0 0 20px rgba(44, 236, 212, 0.8)', '0 0 5px rgba(44, 236, 212, 0.5)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {f.icon}
              </motion.span>
              <motion.div 
                className="feature-text"
                animate={{ x: [0, 2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="feature-title">{f.title}</span>
                <span className="feature-sub">{f.sub}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative Progress indicators shown in the design */}
        <div className="features-indicators" aria-hidden="true">
          <span className="indicator-dash active" />
          <span className="indicator-dash" />
          <span className="indicator-dash" />
        </div>
      </div>
    </section>
  )
}
