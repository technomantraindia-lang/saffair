import { Stagger, StaggerItem } from '../ui/Reveal'
import { ContactIcon } from './ContactIcons'
import { contactCards } from '../../data/contactContent'

export default function ContactCards() {
  return (
    <section className="contact-cards-section">
      <div className="section-inner">
        <Stagger className="contact-cards-grid" stagger={0.1}>
          {contactCards.map((card) => (
            <StaggerItem key={card.id}>
              <a href={card.href} className="contact-info-card">
                <div className="contact-info-top">
                  <div className="contact-info-icon">
                    <ContactIcon name={card.icon} />
                  </div>
                  <div className="contact-info-copy">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </div>
                <span className="contact-info-value">{card.value}</span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
