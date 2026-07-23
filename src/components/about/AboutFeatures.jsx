import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { advancedFeatures } from '../../data/aboutContent'
import imgParticles from '../../assets/about/features/01-captures-fine-particles-borderless-fullsize.png'
import imgAllergens from '../../assets/about/features/02-reduces-allergens-borderless-fullsize.png'
import imgOdors from '../../assets/about/features/03-neutralizes-odors-borderless-fullsize.png'
import imgAirflow from '../../assets/about/features/04-smart-airflow-control-borderless-fullsize.png'
import imgHealth from '../../assets/about/features/card-bg.png'

const featureImages = {
  particles: imgParticles,
  allergens: imgAllergens,
  odors: imgOdors,
  airflow: imgAirflow,
  health: imgHealth,
}

export default function AboutFeatures() {
  return (
    <section className="about-features" id="features">
      <div className="section-inner">
        <Reveal className="about-section-head centered about-features-head">
          <h2>
            <span className="about-features-title-lead">Advanced</span>{' '}
            <span className="about-text-accent">Air Purification Technology</span>
          </h2>
        </Reveal>

        <Stagger className="about-features-grid" stagger={0.08}>
          {advancedFeatures.map((feature) => (
            <StaggerItem key={feature.id}>
              <article
                className="about-feature-card"
                style={{ backgroundImage: `url(${featureImages[feature.image]})` }}
              >
                <div className="about-feature-copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
