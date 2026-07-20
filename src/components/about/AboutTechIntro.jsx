import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { techPillars } from '../../data/aboutContent'
import techVisual from '../../assets/about/tech-intro-visual.png'

export default function AboutTechIntro() {
  return (
    <section className="about-tech-intro" id="technology">
      <div className="section-inner about-tech-intro-inner">
        <Reveal className="about-tech-visual" direction="right">
          <img
            src={techVisual}
            alt="Saffair filtration technology - dirty air in, clean air out"
            className="about-tech-image"
            width={700}
            height={400}
          />
        </Reveal>

        <div className="about-tech-copy">
          <Reveal>
            <h2>
              <span className="about-tech-copy-lead">Introduction to</span>
              <span className="about-text-accent">Saffair Technology</span>
            </h2>
            <p>
              Saffair combines advanced filtration, intelligent sensing, and refined engineering
              to deliver cleaner, fresher, and healthier air - effortlessly.
            </p>
          </Reveal>

          <Stagger className="about-tech-pillars" stagger={0.06}>
            {techPillars.map((item) => (
              <StaggerItem key={item.id}>
                <div className="about-tech-pillar">
                  <div className="about-tech-pillar-icon">
                    <AboutIcon name={item.icon} />
                  </div>
                  <span>{item.title}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
