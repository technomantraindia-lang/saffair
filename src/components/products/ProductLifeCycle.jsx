import { Reveal } from '../ui/Reveal'
import { lifeCycleSteps } from '../../data/productPageContent'

export default function ProductLifeCycle() {
  return (
    <section className="pp-lifecycle">
      <div className="section-inner">
        <Reveal>
          <div className="pp-section-head centered">
            <h2>Product Life Cycle</h2>
            <p>From first install to responsible filter replacement.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="pp-lifecycle-track">
            {lifeCycleSteps.map((step, i) => (
              <div key={step.n} className="pp-lifecycle-item">
                <div className="pp-lifecycle-box">
                  <span className="pp-step-n">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                {i < lifeCycleSteps.length - 1 ? (
                  <span className="pp-lifecycle-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
