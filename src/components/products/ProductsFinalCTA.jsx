import { Reveal } from '../ui/Reveal'
import { finalCta } from '../../data/productPageContent'

export default function ProductsFinalCTA() {
  return (
    <section className="pp-final-cta">
      <div className="section-inner">
        <Reveal>
          <div className="pp-final-panel">
            <div className="pp-final-copy">
              <h2>{finalCta.title}</h2>
              <p>{finalCta.lead}</p>
              <div className="pp-hero-actions">
                <a href={finalCta.primaryCta.href} className="pp-btn pp-btn-primary">
                  {finalCta.primaryCta.label}
                </a>
                <a href={finalCta.secondaryCta.href} className="pp-btn pp-btn-ghost">
                  {finalCta.secondaryCta.label}
                </a>
              </div>
            </div>
            <div className="pp-final-visual">
              <img src={finalCta.image} alt="Saffair product lifestyle" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
