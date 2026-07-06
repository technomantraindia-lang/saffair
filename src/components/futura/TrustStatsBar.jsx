import { Stagger, StaggerItem, CountUp } from '../ui/Reveal'
import { trustMetrics } from '../../data/futuraContent'

const ICONS = {
  shield: '???',
  users: '??',
  box: '??',
  map: '??',
  star: '?',
}

export default function TrustStatsBar() {
  return (
    <section className="futura-trust-bar" aria-label="Trust metrics">
      <div className="section-inner">
        <Stagger className="futura-trust-grid" stagger={0.08}>
          {trustMetrics.map((m) => (
            <StaggerItem key={m.id}>
              <div className="futura-trust-item">
                <span className="futura-trust-icon" aria-hidden="true">
                  {ICONS[m.icon]}
                </span>
                <strong>
                  <CountUp
                    value={m.value}
                    suffix={m.suffix}
                    decimals={m.decimals || 0}
                  />
                </strong>
                <span>{m.label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
