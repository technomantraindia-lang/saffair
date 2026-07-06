import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { futuraTestimonial } from '../../data/futuraContent'

export default function FuturaTestimonial() {
  return (
    <section className="futura-testimonial">
      <div className="section-inner">
        <Reveal>
          <motion.article 
            className="futura-testimonial-card glass-card-premium premium-card-entrance"
            initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 0 40px rgba(44, 236, 212, 0.4)',
              y: -8
            }}
          >
            <motion.div 
              className="futura-testimonial-stars neon-text"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              animate={{ textShadow: ['0 0 5px rgba(44, 236, 212, 0.3)', '0 0 20px rgba(44, 236, 212, 0.7)', '0 0 5px rgba(44, 236, 212, 0.3)'] }}
              customAnimationDuration={2}
            >
              {'⭐'.repeat(futuraTestimonial.rating)}
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="gradient-text"
            >
              &ldquo;{futuraTestimonial.quote}&rdquo;
            </motion.blockquote>
            <motion.footer
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <strong className="neon-text">{futuraTestimonial.author}</strong>
              <span>{futuraTestimonial.role}</span>
            </motion.footer>
          </motion.article>
        </Reveal>
      </div>
    </section>
  )
}
