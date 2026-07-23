import { Reveal } from '../ui/Reveal'
import ctaBg from '../../assets/about/cta-bg.png'

export default function AboutCTA() {
  return (
    <section
      className="about-cta"
      style={{ backgroundImage: `url(${ctaBg})` }}
    >
      <div className="about-cta-shade" aria-hidden="true" />
      <div className="section-inner about-cta-inner">
        <Reveal className="about-cta-copy">
          <h2>
            Innovation Meets <span className="about-text-accent">Performance</span>
          </h2>
          <p>
            Explore the full Saffair range or talk to our team - cleaner air starts with the
            right solution for your space.
          </p>
          <div className="about-hero-actions about-cta-actions">
            <a href="/#products" className="about-btn about-btn-primary">
              Explore Products
              <span className="about-btn-arrow">&rarr;</span>
            </a>
            <a href="/contact" className="about-btn about-btn-ghost">
              Contact Saffair
              <span className="about-btn-arrow">&rarr;</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
