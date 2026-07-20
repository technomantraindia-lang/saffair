import { Stagger, StaggerItem, Reveal } from '../ui/Reveal'
import { ContactIcon } from './ContactIcons'
import { helpCategories } from '../../data/contactContent'

export default function ContactHelpCategories() {
  return (
    <section className="contact-help">
      <div className="section-inner">
        <Reveal className="contact-help-head">
          <h2>What Can We Help You With?</h2>
          <p>Choose the right purification solution for your space and get expert guidance from our team.</p>
        </Reveal>
        <Stagger className="contact-help-grid" stagger={0.1}>
          {helpCategories.map((cat) => (
            <StaggerItem key={cat.id}>
              <article className={`contact-help-card ${cat.featured ? 'featured' : ''}`}>
                <div className="contact-help-icon">
                  <ContactIcon name={cat.icon} />
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
