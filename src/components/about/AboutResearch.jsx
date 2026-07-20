import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { researchStats } from '../../data/aboutContent'
import researchLabImg from '../../assets/about/research-lab.png'

export default function AboutResearch() {
  return (
    <section className="about-research" id="research">
      <div className="section-inner about-research-inner">
        <Reveal className="about-research-copy">
          <h2>
            Research and glimpse{' '}
            <span className="about-text-accent">of past details</span>
          </h2>
          <p>
            Every Saffair product is shaped by extensive research, real world data, and a
            relentless attention to detail.
          </p>

          <Stagger className="about-research-stats" stagger={0.06}>
            {researchStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="about-research-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <Reveal className="about-research-visual" direction="left" delay={0.12}>
          <img
            src={researchLabImg}
            alt="Saffair airflow test laboratory"
            className="about-research-image"
            width={947}
            height={600}
            loading="eager"
            decoding="async"
          />
        </Reveal>
      </div>
    </section>
  )
}
