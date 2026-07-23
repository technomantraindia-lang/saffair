import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { designPhilosophy } from '../../data/aboutContent'
import designProduct from '../../assets/about/pure-430-tech.png'

export default function AboutDesign() {
  return (
    <section className="about-design" id="design">
      <div className="section-inner about-design-inner">
        <Reveal className="about-design-intro">
          <h2 className="about-text-accent">Smart Design Philosophy</h2>
          <p>
            We believe technology should enhance your space, not take over it. Every detail is
            crafted for simplicity, beauty and meaningful performance.
          </p>
        </Reveal>

        <Stagger className="about-design-grid" stagger={0.07}>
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

        <Reveal className="about-design-visual" direction="left" delay={0.1}>
          <img
            src={designProduct}
            alt="Saffair product design detail"
            className="about-design-image"
          />
        </Reveal>
      </div>
    </section>
  )
}
