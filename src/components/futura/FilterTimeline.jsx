import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const timelineData = [
  {
    id: 1,
    time: 'DAY 1',
    title: 'Fresh Filter',
    subtitle: 'Day 1',
    desc: 'Optimal performance right out of the box.',
    image: '/assets/products/purifier_white.png',
    icon: null,
    glowColor: 'var(--timeline-blue)',
    isAlert: false
  },
  {
    id: 2,
    time: 'MONTH 2',
    title: 'Smart Monitoring',
    subtitle: 'Month 2',
    desc: 'Continuous tracking of filter efficiency.',
    image: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="timeline-svg-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    glowColor: 'var(--timeline-blue)',
    isAlert: false
  },
  {
    id: 3,
    time: 'MONTH 4',
    title: 'Performance Check',
    subtitle: 'Month 4',
    desc: 'AI checks performance & notifies you.',
    image: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="timeline-svg-icon">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    glowColor: 'var(--timeline-blue)',
    isAlert: false
  },
  {
    id: 4,
    time: 'MONTH 6',
    title: 'Replace Filter Alert',
    subtitle: 'Month 6',
    desc: 'Replace to maintain peak air quality.',
    image: '/assets/products/filter_cartridge.png',
    icon: null,
    glowColor: 'var(--timeline-red)',
    isAlert: true
  }
]

export default function FilterTimeline() {
  return (
    <section className="timeline-section" id="filter-timeline">
      <div className="section-inner">
        <Reveal>
          <div className="timeline-badge-row">
            <span className="timeline-section-num">07</span>
            <span className="timeline-eyebrow">FILTER LIFE & MAINTENANCE TIMELINE</span>
          </div>
        </Reveal>

        <div className="timeline-container">
          {/* Main timeline track line */}
          <div className="timeline-track-line">
            <motion.div 
              className="timeline-track-fill"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          <div className="timeline-grid">
            {timelineData.map((item, idx) => {
              const [timeUnit, timeValue] = item.time.split(' ')
              return (
                <motion.div
                  key={item.id}
                  className={`timeline-item ${item.isAlert ? 'timeline-alert-item' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                >
                  {/* Glowing milestone circle */}
                  <div className="timeline-node-wrapper">
                    <motion.div 
                      className="timeline-node"
                      style={{ '--node-glow': item.glowColor }}
                      whileHover={{ scale: 1.08 }}
                    >
                      <div className="node-time-label">
                        <span className="node-label-top">{timeUnit}</span>
                        <span className="node-label-num">{timeValue}</span>
                      </div>
                    </motion.div>
                    
                    {/* Vertical connector line pointing down to card */}
                    <div className="timeline-connector-line" style={{ '--connector-color': item.glowColor }}>
                      <div className="timeline-connector-dot"></div>
                    </div>
                  </div>

                  {/* Milestone glassmorphic card container */}
                  <div className="timeline-milestone-card" style={{ '--card-glow': item.glowColor }}>
                    <div className="timeline-visual-wrapper">
                      {item.image && (
                        <div className="timeline-img-box">
                          <img src={item.image} alt={item.title} className="timeline-product-img" />
                          {item.isAlert && (
                            <div className="timeline-alert-badge-warning">
                              <svg viewBox="0 0 24 24" fill="currentColor" className="alert-badge-warning-icon">
                                <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                      )}
                      {item.icon && (
                        <div className="timeline-icon-box">
                          {item.icon}
                        </div>
                      )}
                    </div>

                    <div className="timeline-text-box">
                      <span className="timeline-sub">{item.subtitle}</span>
                      <h4 className="timeline-title">{item.title}</h4>
                      <p className="timeline-desc">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
