import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { wireframeLeft, wireframeRight } from '../../data/aboutContent'
import wireframeFull from '../../assets/about/wireframe-full.png'

export default function AboutWireframe() {
  return (
    <section className="about-wireframe" id="wireframe">
      <div className="section-inner">
        <Reveal className="about-section-head centered">
          <h2>Technology Infographic / Working Wireframe</h2>
        </Reveal>

        <Reveal className="about-wireframe-banner-wrap">
          <img
            src={wireframeFull}
            alt="Saffair technology infographic showing internal components and filtration layers with labeled callouts"
            className="about-wireframe-banner"
            width={932}
            height={260}
          />
        </Reveal>

        <div className="about-wireframe-mobile-cards">
          <Stagger className="about-wireframe-mobile-grid" stagger={0.04}>
            {[...wireframeLeft, ...wireframeRight].map((item) => (
              <StaggerItem key={item.id}>
                <article className="about-wireframe-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
