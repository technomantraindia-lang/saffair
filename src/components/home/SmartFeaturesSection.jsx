import { Stagger, StaggerItem, TextReveal, Reveal } from '../ui/Reveal'
import { smartFeatures } from '../../data/content'

const ICONS = {
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  pulse: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 12h3l2-6 4 12 2-6h5" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
    </svg>
  ),
}

export default function SmartFeaturesSection() {
  return (
    <section className="section-full mila-smart" id="smart">
      <div className="section-inner">
        <div className="mila-smart-head">
          <TextReveal
            text={'She safeguards your home\nfrom the dangers you\ncan\'t see or smell.'}
            className="mila-smart-title"
          />
          <Reveal delay={0.25}>
            <p className="mila-smart-lead">
              It is impossible to know what is in your air - until now. SAFFAIR sensors
              track pollution in real time, and they do not miss a thing.
            </p>
          </Reveal>
        </div>

        <Stagger className="mila-smart-grid" stagger={0.15}>
          {smartFeatures.map((f) => (
            <StaggerItem key={f.id}>
              <article className="mila-smart-card">
                <div className="mila-smart-icon">{ICONS[f.icon]}</div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
