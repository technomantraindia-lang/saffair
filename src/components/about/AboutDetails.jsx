import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { designDetails } from '../../data/aboutContent'

export default function AboutDetails() {
  return (
    <section className="about-details">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>
            Modern & Minimal <span className="about-text-accent">Design Details</span>
          </h2>
        </Reveal>

        <Stagger className="about-details-grid" stagger={0.07}>
          {designDetails.map((item) => (
            <StaggerItem key={item.id}>
              <article className="about-detail-card">
                <div className="about-detail-image-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
