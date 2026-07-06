import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

export default function FuturaCTA() {
  return (
    <section className="futura-cta" id="contact">
      <motion.div 
        className="futura-cta-glow" 
        aria-hidden="true"
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <div className="section-inner futura-cta-inner">
        <Reveal className="futura-cta-copy">
          <motion.h2 
            className="futura-section-title gradient-text"
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Breathe Pure.
            <br />
            <motion.span 
              className="futura-text-glow neon-text"
              animate={{ textShadow: ['0 0 10px rgba(44, 236, 212, 0.3)', '0 0 40px rgba(44, 236, 212, 0.8)', '0 0 10px rgba(44, 236, 212, 0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Stay Ahead.
            </motion.span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Every Breath Counts. Make it pure with SAFFAIR.
          </motion.p>
          <motion.a 
            href="#products" 
            className="futura-btn futura-btn-primary futura-btn-lg btn-pulse-glow interactive-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: ['0 0 20px rgba(44, 236, 212, 0.3)', '0 0 40px rgba(44, 236, 212, 0.6)', '0 0 20px rgba(44, 236, 212, 0.3)']
            }}
            customAnimationDuration={2}
          >
            Start Your Clean Air Journey
          </motion.a>
        </Reveal>

        <Reveal className="futura-cta-perks" delay={0.15}>
          <motion.div 
            className="futura-perk glass-card-premium interactive-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.03 }}
          >
            <motion.span 
              className="neon-text"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚚
            </motion.span>
            Free Shipping
          </motion.div>
          <motion.div 
            className="futura-perk glass-card-premium interactive-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.03 }}
          >
            <motion.span 
              className="neon-text"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            >
              ⭐
            </motion.span>
            2 Year Warranty
          </motion.div>
          <motion.div 
            className="futura-perk glass-card-premium interactive-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.03 }}
          >
            <motion.span 
              className="neon-text"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            >
              💬
            </motion.span>
            24/7 Support
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
