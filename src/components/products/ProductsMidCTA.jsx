import { Reveal } from '../ui/Reveal'
import { midCta } from '../../data/productPageContent'

export default function ProductsMidCTA() {
  return (
    <section className="pp-mid-cta">
      <div className="section-inner">
        <Reveal>
          <div className="pp-mid-cta-panel">
            <h2>{midCta.title}</h2>
            <div className="pp-hero-actions">
              <a href={midCta.primaryCta.href} className="pp-btn pp-btn-primary">
                {midCta.primaryCta.label}
              </a>
              <a href={midCta.secondaryCta.href} className="pp-btn pp-btn-ghost">
                {midCta.secondaryCta.label}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
