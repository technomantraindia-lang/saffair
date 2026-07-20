import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { JourneyIcon } from './JourneyIcons'
import { journeySteps } from '../../data/aboutContent'

export default function AboutJourney() {
  return (
    <section className="about-journey" id="journey">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>
            The <span className="about-text-accent">Saffair</span> Journey
          </h2>
        </Reveal>

        <div className="about-journey-timeline">
          <div className="about-journey-line" aria-hidden="true" />

          <Stagger className="about-journey-grid" stagger={0.08}>
            {journeySteps.map((step) => (
              <StaggerItem key={step.id}>
                <article className="about-journey-item">
                  <div className="about-journey-node-wrap">
                    <span className="about-journey-node">{step.id}</span>
                    <span className="about-journey-connector" aria-hidden="true" />
                  </div>

                  <div className="about-journey-card">
                    <div className="about-journey-icon">
                      <JourneyIcon name={step.icon} title={step.title} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
