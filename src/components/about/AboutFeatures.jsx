import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { advancedFeatures } from '../../data/aboutContent'
import cardBg from '../../assets/about/features/card-bg.png'

export default function AboutFeatures() {
  return (
    <section className="about-features" id="features">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>
            Advanced Air Purification <span className="about-text-accent">Technology</span>
          </h2>
          <p>Every layer of performance is designed for healthier everyday living.</p>
        </Reveal>

        <Stagger className="about-features-grid" stagger={0.08}>
          {advancedFeatures.map((feature) => (
            <StaggerItem key={feature.id}>
              <article
                className="about-feature-card"
                style={{ backgroundImage: `url(${cardBg})` }}
              >
                <div className="about-feature-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  <div className="about-feature-icon">
                    <AboutIcon name={feature.icon} />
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
