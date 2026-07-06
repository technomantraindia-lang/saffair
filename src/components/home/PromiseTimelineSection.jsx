import { Stagger, StaggerItem, TextReveal, Reveal } from '../ui/Reveal'
import { promiseTimeline } from '../../data/content'

export default function PromiseTimelineSection() {
  return (
    <section className="section-full mila-promise">
      <div className="section-inner">
        <TextReveal
          text={'SAFFAIR is your\nride-or-die home appliance.'}
          className="mila-promise-title"
        />
        <Reveal delay={0.2}>
          <p className="mila-promise-lead">
            Our customers choose SAFFAIR for the health of their loved ones, and we take
            that responsibility seriously. We are here to support you for a long, long time.
          </p>
        </Reveal>

        <Stagger className="mila-promise-track" stagger={0.14}>
          {promiseTimeline.map((item) => (
            <StaggerItem key={item.period}>
              <article className="mila-promise-card">
                <span className="mila-promise-period">{item.period}</span>
                <span className="mila-promise-emoji" aria-hidden="true">{item.emoji}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
