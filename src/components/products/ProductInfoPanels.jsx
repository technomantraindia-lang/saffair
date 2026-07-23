import { Reveal } from '../ui/Reveal'
import { howToPanel, sizingPanel } from '../../data/productPageContent'

export default function ProductInfoPanels() {
  return (
    <section className="pp-info-panels">
      <div className="section-inner pp-info-grid">
        <Reveal className="pp-info-card">
          <h3>{sizingPanel.title}</h3>
          <div className="pp-info-media">
            <img src={sizingPanel.image} alt="" />
          </div>
          <ul className="pp-info-rows">
            {sizingPanel.rows.map((row) => (
              <li key={row.label}>
                <strong>{row.label}</strong>
                <span>{row.value}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="pp-info-card">
          <h3>{howToPanel.title}</h3>
          <div className="pp-info-media">
            <img src={howToPanel.image} alt="" />
          </div>
          <ol className="pp-howto-steps">
            {howToPanel.steps.map((step) => (
              <li key={step.n}>
                <span className="pp-step-n">{step.n}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
