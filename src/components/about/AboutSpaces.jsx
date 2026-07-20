import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { spaceCards } from '../../data/aboutContent'

export default function AboutSpaces() {
  return (
    <section className="about-spaces">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>
            Designed for <span className="about-text-accent">Contemporary Homes</span>
          </h2>
          <p>Saffair belongs in the spaces where you live, rest, travel, and work.</p>
        </Reveal>

        <Stagger className="about-spaces-grid" stagger={0.08}>
          {spaceCards.map((card) => (
            <StaggerItem key={card.id}>
              <article className="about-space-card">
                <img src={card.image} alt={card.title} loading="lazy" />
                <div className="about-space-overlay">
                  <div className="about-space-icon">
                    <AboutIcon name={card.icon} />
                  </div>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
