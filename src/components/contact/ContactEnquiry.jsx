import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { ContactIcon } from './ContactIcons'
import { productOptions, supportStats } from '../../data/contactContent'

export default function ContactEnquiry() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="contact-enquiry" id="enquiry">
      <div className="section-inner contact-enquiry-inner">
        <Reveal className="contact-form-panel">
          <h2>
            <span className="contact-dot" aria-hidden="true" />
            Send Us an Enquiry
          </h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="contact-field">
              <ContactIcon name="user" />
              <input type="text" name="name" placeholder="Full Name" required />
            </label>
            <label className="contact-field">
              <ContactIcon name="phone" />
              <input type="tel" name="phone" placeholder="Phone Number" required />
            </label>
            <label className="contact-field">
              <ContactIcon name="email" />
              <input type="email" name="email" placeholder="Email Address" required />
            </label>
            <label className="contact-field contact-field-select">
              <select name="product" defaultValue="" required>
                <option value="" disabled>
                  Product Interest
                </option>
                {productOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="contact-field contact-field-area">
              <textarea name="message" rows={4} placeholder="Message" required />
            </label>
            <button type="submit" className="contact-submit-btn">
              {submitted ? 'Enquiry Sent' : 'Submit Enquiry'}
              <span className="contact-submit-arrow">&rarr;</span>
            </button>
          </form>
        </Reveal>

        <Reveal className="contact-support-panel" direction="left" delay={0.1}>
          <span className="contact-online-badge">Support Online</span>
          <h3 className="contact-support-title">We're Here for You</h3>
          <div className="contact-support-visual">
            <div className="contact-support-glow" aria-hidden="true" />
            <motion.img
              src="/assets/contact/contact-page-reference.png"
              alt="SAFFAIR support visual"
              className="contact-support-product"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="contact-support-stats">
            {supportStats.map((stat) => (
              <div key={stat.label} className="contact-support-stat">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
          <p className="contact-social-proof">
            Trusted by thousands of happy SAFFAIR customers
          </p>
          <div className="contact-avatars" aria-hidden="true">
            <span className="contact-avatar">P</span>
            <span className="contact-avatar">R</span>
            <span className="contact-avatar">A</span>
            <span className="contact-avatar">S</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
