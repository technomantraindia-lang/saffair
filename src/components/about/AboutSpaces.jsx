import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { spaceCards } from '../../data/aboutContent'
import imgLiving from '../../assets/about/spaces/living.png'
import imgBedroom from '../../assets/about/spaces/bedroom.png'
import imgCar from '../../assets/about/spaces/car.png'
import imgWorkspace from '../../assets/about/spaces/workspace.png'

const spaceImages = {
  living: imgLiving,
  bedroom: imgBedroom,
  car: imgCar,
  workspace: imgWorkspace,
}

export default function AboutSpaces() {
  return (
    <section className="about-spaces" id="spaces">
      <div className="section-inner">
        <Reveal className="about-section-head centered about-spaces-head">
          <h2>
            Designed for <span className="about-text-accent">Contemporary</span> Homes
          </h2>
        </Reveal>

        <Stagger className="about-spaces-grid" stagger={0.08}>
          {spaceCards.map((card) => (
            <StaggerItem key={card.id}>
              <article className="about-space-card">
                <div className="about-space-media">
                  <img
                    src={spaceImages[card.image]}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="about-space-overlay">
                  <div className="about-space-icon" aria-hidden="true">
                    <AboutIcon name={card.icon} />
                  </div>
                  <div className="about-space-copy">
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
