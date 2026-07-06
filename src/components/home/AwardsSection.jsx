import { motion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { awards } from '../../data/content'

const marqueeItems = [...awards, ...awards]

export default function AwardsSection() {
  return (
    <section className="section-full awards-section">
      <Reveal className="section-header center">
        <span className="section-eyebrow">Recognition</span>
        <h2 className="section-title">
          Trusted technology.
          <br />
          <em>Certified performance.</em>
        </h2>
      </Reveal>

      <div className="marquee-wrap" aria-hidden="true">
        <motion.div
          className="marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {marqueeItems.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="section-inner">
        <Stagger className="awards-grid">
          {awards.map((a) => (
            <StaggerItem key={a}>
              <div className="award-badge">{a}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
