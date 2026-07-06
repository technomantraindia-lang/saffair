import { CountUp, Reveal, TextReveal } from '../ui/Reveal'
import { stats } from '../../data/content'

export default function StatsSection() {
  return (
    <section className="section-full mila-stats">
      <div className="section-inner">
        <TextReveal
          text={'Unmatched power-to-size\nperformance.'}
          className="mila-stats-title"
        />
        <Reveal delay={0.2}>
          <p className="mila-stats-lead">
            Slim profiles with industry-leading CADR - powerful purification without
            dominating your room. BOOM.
          </p>
        </Reveal>

        <div className="mila-stats-grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} direction="scale">
              <div className="mila-stat-card">
                <div className="mila-stat-value">
                  <CountUp
                    value={s.value}
                    prefix={s.prefix || ''}
                    suffix={s.suffix}
                    decimals={s.decimals || 0}
                  />
                </div>
                <span className="mila-stat-label">{s.label}</span>
                <div className="mila-stat-bar">
                  <div
                    className="mila-stat-bar-fill"
                    style={{ '--progress': `${s.progress}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
