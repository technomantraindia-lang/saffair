import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { designPhilosophy } from '../../data/aboutContent'

export default function AboutDesign() {
  return (
    <section className="about-design">
      <div className="section-inner about-design-inner">
        <div className="about-design-copy">
          <Reveal>
            <h2>
              Smart Design <span className="about-text-accent">Philosophy</span>
            </h2>
          </Reveal>
          <Stagger className="about-design-grid" stagger={0.08}>
            {designPhilosophy.map((item) => (
              <StaggerItem key={item.id}>
                <article className="about-design-card">
                  <div className="about-design-icon">
                    <AboutIcon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="about-design-visual" direction="left" delay={0.1}>
          <img
            src="/assets/products/pure-430-v1-side.png"
            alt="Saffair design detail"
            className="about-design-image"
          />
        </Reveal>
      </div>
    </section>
  )
}
