import { CountUp, TextReveal, Stagger, StaggerItem } from '../ui/Reveal'
import { filterTypes } from '../../data/content'

export default function PerformanceSection() {
  return (
    <section className="section-full mila-pollutants" id="filtration-performance">
      <div className="section-inner">
        <TextReveal
          text={'She filters 99.9% of smog,\nbecause pollution has no\nplace in your home.'}
          className="mila-pollutants-title"
        />

        <Stagger className="mila-pollutant-row" stagger={0.1}>
          {filterTypes.map((f) => (
            <StaggerItem key={f.label}>
              <div className="mila-pollutant">
                <span className="mila-pollutant-emoji">{f.emoji}</span>
                <strong>
                  <CountUp value={f.removal} suffix="%" decimals={f.removal % 1 ? 1 : 0} />
                </strong>
                <span>{f.label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
