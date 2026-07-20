import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { faqItems } from '../../data/contactContent'

export default function ContactFAQ() {
  const [openId, setOpenId] = useState(null)

  return (
    <section className="contact-faq">
      <div className="section-inner contact-faq-inner">
        <Reveal className="contact-faq-head">
          <h2>Quick Help</h2>
          <p>Find answers to common questions about products, support, and enquiries.</p>
        </Reveal>
        <Stagger className="contact-faq-grid" stagger={0.08}>
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <StaggerItem key={item.id}>
                <div className={`contact-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="contact-faq-trigger"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="contact-faq-icon">{isOpen ? '-' : '+'}</span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="contact-faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
