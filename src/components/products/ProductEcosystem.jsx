import { Reveal } from '../ui/Reveal'
import { ecosystemItems } from '../../data/productPageContent'

const icons = {
  'smart-air': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12h4l2-6 4 12 2-6h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'filter-grade': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 5h16M7 12h10M10 19h4" strokeLinecap="round" />
    </svg>
  ),
  fragrance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3c2 3 5 5 5 9a5 5 0 1 1-10 0c0-4 3-6 5-9z" strokeLinejoin="round" />
    </svg>
  ),
  'life-cycle': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12a8 8 0 0 1 13.5-5.8M20 12a8 8 0 0 1-13.5 5.8" strokeLinecap="round" />
      <path d="M17 3v4h4M7 21v-4H3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function ProductEcosystem() {
  return (
    <section className="pp-ecosystem" id="ecosystem">
      <div className="section-inner">
        <Reveal>
          <div className="pp-section-head centered">
            <h2>Product Ecosystem</h2>
            <p>Everything that surrounds clean air - sensing, filtration, fragrance, and ownership.</p>
          </div>
        </Reveal>

        <div className="pp-eco-grid">
          {ecosystemItems.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06} className="pp-eco-item">
              <div className="pp-eco-icon">{icons[item.id]}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
