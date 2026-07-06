import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CountUp, Reveal } from '../ui/Reveal'
import { aqiData, pollutants } from '../../data/futuraContent'

export default function AirEcosystem() {
  const gaugeRef = useRef(null)
  const inView = useInView(gaugeRef, { once: true, margin: '-60px' })
  const gaugeOffset = 283 - (aqiData.value / 300) * 283

  return (
    <section className="futura-ecosystem" id="insights">
      <div className="section-inner futura-ecosystem-inner">
        <Reveal className="futura-ecosystem-copy">
          <h2 className="futura-section-title gradient-text">
            The Air Indoors Can Be
            <br />
            <motion.span 
              className="futura-text-glow neon-text"
              animate={{ textShadow: ['0 0 5px rgba(44, 236, 212, 0.5)', '0 0 30px rgba(44, 236, 212, 0.8)', '0 0 5px rgba(44, 236, 212, 0.5)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              5x Dirtier Than Outdoors.
            </motion.span>
          </h2>
          <p className="futura-section-lead">
            SAFFAIR sensors track what you cannot see - PM2.5, VOCs, humidity, and
            real-time air quality across every room.
          </p>
        </Reveal>

        <div className="futura-ecosystem-diagram">
          <motion.span 
            className="futura-diagram-title gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What&apos;s in Your Air?
          </motion.span>
          {pollutants.map((p, i) => (
            <motion.div
              key={p.id}
              className={`futura-orbit-node futura-orbit-${i + 1} interactive-hover`}
              animate={{ 
                scale: [1, 1.08, 1],
                filter: ['drop-shadow(0 0 5px rgba(44, 236, 212, 0.3))', 'drop-shadow(0 0 20px rgba(44, 236, 212, 0.6))', 'drop-shadow(0 0 5px rgba(44, 236, 212, 0.3))']
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
              whileHover={{ scale: 1.15 }}
            >
              <span>{p.emoji}</span>
              <small className="neon-text">{p.label}</small>
            </motion.div>
          ))}
          <motion.div 
            className="futura-orbit-core"
            animate={{ boxShadow: ['0 0 10px rgba(44, 236, 212, 0.3)', '0 0 30px rgba(44, 236, 212, 0.6)', '0 0 10px rgba(44, 236, 212, 0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <div className="futura-aqi-dashboard glass-card-premium" ref={gaugeRef}>
          <motion.h3
            className="gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Indoor Air Quality
          </motion.h3>
          <div className="futura-aqi-gauge">
            <svg viewBox="0 0 120 70" className="futura-gauge-svg">
              <path
                d="M 10 60 A 50 50 0 0 1 110 60"
                fill="none"
                stroke="rgba(44,236,212,0.15)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <motion.path
                d="M 10 60 A 50 50 0 0 1 110 60"
                fill="none"
                stroke="url(#aqiGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="283"
                initial={{ strokeDashoffset: 283 }}
                animate={inView ? { strokeDashoffset: gaugeOffset } : {}}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <defs>
                <linearGradient id="aqiGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0E6E63" />
                  <stop offset="100%" stopColor="#2cecd4" />
                </linearGradient>
              </defs>
            </svg>
            <motion.div 
              className="futura-aqi-value"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              animate={{ textShadow: ['0 0 0px rgba(44, 236, 212, 0)', '0 0 20px rgba(44, 236, 212, 0.5)', '0 0 0px rgba(44, 236, 212, 0)'] }}
              customAnimationDuration={3}
            >
              <CountUp value={aqiData.value} />
              <span className={`futura-aqi-status futura-aqi-${aqiData.status.toLowerCase()} neon-text`}>
                {aqiData.status}
              </span>
            </motion.div>
          </div>

          <motion.div 
            className="futura-aqi-metrics"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {aqiData.metrics.map((m, idx) => (
              <motion.div 
                key={m.label} 
                className="futura-aqi-metric interactive-hover"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <span>{m.label}</span>
                <strong>
                  {m.value} <small>{m.unit}</small>
                </strong>
              </motion.div>
            ))}
          </motion.div>

          <motion.button 
            type="button" 
            className="futura-btn futura-btn-ghost futura-btn-sm interactive-hover btn-pulse-glow"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Live Air Map
          </motion.button>
        </div>
      </div>
    </section>
  )
}
