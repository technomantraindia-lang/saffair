import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { processSteps } from '../../data/aboutContent'

export default function AboutProcess() {
  return (
    <section className="about-process">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>
            How Our Technology <span className="about-text-accent">Works</span>
          </h2>
          <p>A clear path from polluted intake to clean, monitored output.</p>
        </Reveal>

        <Stagger className="about-process-flow" stagger={0.06}>
          {processSteps.map((step, index) => (
            <StaggerItem key={step.id}>
              <div className="about-process-step">
                <div className="about-process-icon">
                  <AboutIcon name={step.icon} />
                </div>
                <strong>{step.label}</strong>
                {index < processSteps.length - 1 && (
                  <span className="about-process-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
