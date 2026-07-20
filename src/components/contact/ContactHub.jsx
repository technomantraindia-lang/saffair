import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ContactIcon } from './ContactIcons'
import {
  contactTabs,
  faqItems,
  chatInfo,
  textInfo,
  emailInfo,
  careerRoles,
  writeFormFields,
} from '../../data/contactContent'

function FaqPanel() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null)

  return (
    <div className="contact-panel">
      <h2>Had a Question?</h2>
      <p className="contact-panel-lead">Find an Answer (FAQs)</p>
      <div className="contact-faq-list">
        {faqItems.map((item, index) => {
          const isOpen = openId === item.id
          return (
            <div key={item.id} className={`contact-faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="contact-faq-trigger"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
              >
                <span>
                  {index + 1}. {item.question}
                </span>
                <span className="contact-faq-icon">{isOpen ? '-' : '+'}</span>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="contact-faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ChannelPanel({ title, body, phone, phoneHref, email, emailHref, image, imageAlt }) {
  return (
    <div className="contact-panel contact-channel-panel">
      <div className="contact-channel-copy">
        <h2>{title}</h2>
        <p className="contact-panel-lead">{body}</p>
        {phone && (
          <a href={phoneHref} className="contact-channel-value" target="_blank" rel="noopener noreferrer">
            {phone}
          </a>
        )}
        {email && (
          <a href={emailHref} className="contact-channel-value">
            {email}
          </a>
        )}
      </div>
      {image && (
        <div className="contact-channel-visual">
          <img src={image} alt={imageAlt || title} />
        </div>
      )}
    </div>
  )
}

function CareerPanel() {
  return (
    <div className="contact-panel">
      <h2>Want to join the Saffair?</h2>
      <p className="contact-panel-lead">Choose a path and write to the matching team inbox.</p>
      <div className="contact-career-grid">
        {careerRoles.map((role) => (
          <a key={role.id} href={role.href} className="contact-career-card">
            <strong>{role.title}</strong>
            <span>{role.email}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function WritePanel() {
  const [submitted, setSubmitted] = useState(false)
  const [message, setMessage] = useState('')
  const words = message.trim() ? message.trim().split(/\s+/).length : 0

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2800)
  }

  return (
    <div className="contact-panel">
      <h2>{writeFormFields.title}</h2>
      <p className="contact-panel-lead">Please Write In 100 words</p>
      <form className="contact-write-form" onSubmit={handleSubmit}>
        <div className="contact-write-row">
          <label className="contact-write-field">
            <span>First Name*</span>
            <input type="text" name="firstName" required />
          </label>
          <label className="contact-write-field">
            <span>Last Name*</span>
            <input type="text" name="lastName" required />
          </label>
        </div>
        <label className="contact-write-field">
          <span>Email ID*</span>
          <input type="email" name="email" required />
        </label>
        <label className="contact-write-field">
          <span>Purpose / Title*</span>
          <select name="purpose" defaultValue="" required>
            <option value="" disabled>
              Select purpose
            </option>
            {writeFormFields.purposeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
        <label className="contact-write-field">
          <span>How we can help you?</span>
          <textarea
            name="message"
            rows={5}
            maxLength={700}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Please Write In 100 words"
            required
          />
          <small className="contact-word-count">{words}/100 words</small>
        </label>
        <button type="submit" className="contact-submit-btn">
          {submitted ? 'Submitted' : writeFormFields.submitLabel}
          <span className="contact-submit-arrow">&rarr;</span>
        </button>
      </form>
    </div>
  )
}

function ActivePanel({ tabId }) {
  switch (tabId) {
    case 'faqs':
      return <FaqPanel />
    case 'chat':
      return (
        <ChannelPanel
          title={chatInfo.title}
          body={chatInfo.body}
          phone={chatInfo.phone}
          phoneHref={chatInfo.phoneHref}
          image={chatInfo.image}
          imageAlt="WhatsApp chat"
        />
      )
    case 'text':
      return (
        <ChannelPanel
          title={textInfo.title}
          body={textInfo.body}
          phone={textInfo.phone}
          phoneHref={textInfo.phoneHref}
          image={textInfo.image}
          imageAlt="Text message"
        />
      )
    case 'email':
      return (
        <ChannelPanel
          title={emailInfo.title}
          body={emailInfo.body}
          email={emailInfo.email}
          emailHref={emailInfo.emailHref}
          image={emailInfo.image}
          imageAlt="Email envelope"
        />
      )
    case 'career':
      return <CareerPanel />
    case 'write':
      return <WritePanel />
    default:
      return <FaqPanel />
  }
}

export default function ContactHub() {
  const [activeTab, setActiveTab] = useState('faqs')

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (contactTabs.some((tab) => tab.id === hash)) {
        setActiveTab(hash)
      }
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  return (
    <section className="contact-hub" id="contact-options">
      <div className="section-inner">
        <div className="contact-hub-layout">
          <aside className="contact-sidebar" aria-label="Contact options">
            {contactTabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  id={tab.id}
                  className={`contact-tab ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id)
                    window.history.replaceState(null, '', `#${tab.id}`)
                  }}
                  aria-pressed={isActive}
                >
                  <span className="contact-tab-icon">
                    <ContactIcon name={tab.icon} />
                  </span>
                  <span className="contact-tab-copy">
                    <strong>{tab.label}</strong>
                    <small>{tab.sub}</small>
                  </span>
                </button>
              )
            })}
          </aside>

          <div className="contact-main">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <ActivePanel tabId={activeTab} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
