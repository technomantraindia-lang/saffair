import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { designDetails } from '../../data/aboutContent'
import imgRounded from '../../assets/about/details/rounded-body.png'
import imgVents from '../../assets/about/details/clean-air-vents.png'
import imgTouch from '../../assets/about/details/soft-touch.png'
import imgCompact from '../../assets/about/details/compact-shape.png'
import imgFinish from '../../assets/about/details/premium-finish.png'

const detailImages = {
  rounded: imgRounded,
  vents: imgVents,
  touch: imgTouch,
  compact: imgCompact,
  finish: imgFinish,
}

export default function AboutDetails() {
  return (
    <section className="about-details" id="design-details">
      <div className="section-inner">
        <Reveal className="about-section-head centered about-details-head">
          <h2>Modern & Minimal Design Details</h2>
        </Reveal>

        <Stagger className="about-details-grid" stagger={0.07}>
          {designDetails.map((item) => (
            <StaggerItem key={item.id}>
              <article className="about-detail-card">
                <div className="about-detail-media">
                  <img
                    src={detailImages[item.image]}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="about-detail-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
