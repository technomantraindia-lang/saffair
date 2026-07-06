import { motion } from 'framer-motion'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { techSpecs } from '../../data/futuraContent'

export default function TechSpecsRow() {
  return (
    <section className="futura-tech-specs" aria-label="Technology specifications">
      <div className="section-inner">
        <Stagger className="futura-tech-grid" stagger={0.07}>
          {techSpecs.map((spec, idx) => (
            <StaggerItem key={spec.label}>
              <motion.div 
                className="futura-tech-item glass-card-premium interactive-hover"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -6, scale: 1.03 }}
              >
                <motion.span 
                  className="futura-tech-icon neon-text"
                  aria-hidden="true"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  ✨
                </motion.span>
                <span className="tech-spec-label">{spec.label}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
