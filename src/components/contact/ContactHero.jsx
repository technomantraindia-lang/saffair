import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { ContactIcon } from './ContactIcons'
import { contactHero, contactBadges } from '../../data/contactContent'

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-bg" aria-hidden="true">
        <img src="/assets/contact/contact-banner-bg.png" alt="" className="contact-hero-bg-img" />
        <div className="contact-hero-overlay" />
      </div>
      <div className="contact-hero-glow" aria-hidden="true" />
      <div className="section-inner contact-hero-inner contact-hero-inner--banner">
        <div className="contact-hero-copy">
          <Reveal>
            <nav className="contact-breadcrumb" aria-label="Breadcrumb">
              {contactHero.breadcrumb.map((item, i) => (
                <span key={item}>
                  {i > 0 && <span className="contact-breadcrumb-sep">&gt;</span>}
                  {i === 0 ? <a href="/">{item}</a> : <span>{item}</span>}
                </span>
              ))}
            </nav>
            <h1 className="contact-hero-title">{contactHero.title}</h1>
            <p className="contact-hero-lead">{contactHero.lead}</p>
            <div className="contact-hero-actions">
              <a href="#write" className="contact-btn contact-btn-primary">
                Send Enquiry
                <span className="contact-btn-arrow">&rarr;</span>
              </a>
              <a href="/#products" className="contact-btn contact-btn-ghost">
                Explore Products
                <span className="contact-btn-arrow">&rarr;</span>
              </a>
            </div>
            <div className="contact-hero-badges">
              {contactBadges.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  className="contact-hero-badge"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <ContactIcon name={badge.icon} />
                  <span>{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
