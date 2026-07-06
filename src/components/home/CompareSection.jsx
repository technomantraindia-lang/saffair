import { Reveal } from '../ui/Reveal'
import { compareModels, getProduct, products } from '../../data/content'

export default function CompareSection() {
  const compared = compareModels.map((m) => ({
    ...m,
    product: getProduct(m.productId),
  }))

  return (
    <section className="section-full mila-compare">
      <div className="section-inner">
        <Reveal className="section-header center">
          <span className="section-eyebrow">Compare</span>
          <h2 className="section-title">Two sizes. Infinite clean air.</h2>
        </Reveal>

        <div className="mila-compare-grid">
          {compared.map(({ product, size, badge }) => product && (
            <Reveal key={product.id} className="mila-compare-card">
              <span className="mila-compare-badge">{badge}</span>
              <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
              <h3>{product.shortName}</h3>
              <p className="mila-compare-size">{size}</p>
              <ul>
                <li>{product.coverage} coverage</li>
                <li>{product.power} power</li>
                <li>{product.highlight}</li>
              </ul>
              <a href="#contact" className="btn btn-dark btn-sm">Enquire</a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mila-filter-row" delay={0.15}>
          <h3>Seven personalized filter options</h3>
          <p>Traditional purifiers use one generic filter. SAFFAIR offers unique filters for your specific air needs.</p>
          <div className="mila-filter-orbit">
            {products.slice(0, 6).map((p) => (
              <div key={p.id} className="mila-filter-chip">
                <img src={p.image} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
