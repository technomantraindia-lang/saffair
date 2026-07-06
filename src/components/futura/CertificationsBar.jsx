import { motion } from 'framer-motion'
import { certifications } from '../../data/futuraContent'

export default function CertificationsBar() {
  return (
    <section className="futura-certs" aria-label="Certifications">
      <div className="section-inner">
        <motion.div 
          className="futura-certs-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {certifications.map((cert, idx) => (
            <motion.span 
              key={cert} 
              className="futura-cert-badge glass-card-premium interactive-hover neon-text"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, rotate: 2 }}
              animate={{ 
                boxShadow: ['0 0 10px rgba(44, 236, 212, 0.2)', '0 0 20px rgba(44, 236, 212, 0.5)', '0 0 10px rgba(44, 236, 212, 0.2)']
              }}
              transition={{
                scale: { delay: idx * 0.1, duration: 0.5 },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
            >
              {cert}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
