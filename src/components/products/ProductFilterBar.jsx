import { Reveal } from '../ui/Reveal'
import { filterBarItems } from '../../data/productPageContent'

const filterIcons = {
  'room-size': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
    </svg>
  ),
  'filter-grade': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 5h16M7 12h10M10 19h4" strokeLinecap="round" />
    </svg>
  ),
  fragrance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 3c2 3 5 5 5 9a5 5 0 1 1-10 0c0-4 3-6 5-9z" />
    </svg>
  ),
  'life-cycle': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" strokeLinecap="round" />
    </svg>
  ),
  usage: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M8 4h8v4H8zM6 8h12v12H6z" strokeLinejoin="round" />
    </svg>
  ),
  recommended: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" strokeLinejoin="round" />
    </svg>
  ),
}

export default function ProductFilterBar() {
  return (
    <section className="pp-filter-bar" aria-label="Product attributes">
      <div className="section-inner">
        <Reveal>
          <div className="pp-filter-row">
            {filterBarItems.map((item) => (
              <div key={item.id} className="pp-filter-item">
                <span className="pp-filter-icon">{filterIcons[item.id]}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
