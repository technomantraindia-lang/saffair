import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { features } from '../../data/content'

export default function FeaturesSection() {
  return (
    <section className="features-section" id="technology">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Smart Technology</span>
          <h2 className="section-title">
            Say hello to <span className="text-accent">SAFFAIR</span>
          </h2>
          <p className="section-desc">
            Your partner for a cleaner, healthier home. Engineered with
            cutting-edge filtration, intelligent sensors, and energy-efficient
            performance.
          </p>
        </Reveal>

        <Stagger className="features-grid">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <article className="feature-card">
                <span className="feature-icon" aria-hidden="true">
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
                <div className="feature-card-shine" aria-hidden="true" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
