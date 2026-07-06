import { Stagger, StaggerItem } from '../ui/Reveal'
import { trustChips } from '../../data/content'

export default function TrustStrip() {
  return (
    <section className="section-full trust-strip">
      <Stagger className="trust-strip-inner">
        {trustChips.map((chip) => (
          <StaggerItem key={chip}>
            <span className="trust-chip">{chip}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
