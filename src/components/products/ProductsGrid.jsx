import { Reveal } from '../ui/Reveal'
import { productCards } from '../../data/productPageContent'

export default function ProductsGrid({ onViewDetails }) {
  return (
    <section className="pp-grid-section" id="product-grid">
      <div className="section-inner">
        <Reveal>
          <div className="pp-section-head centered">
            <h2>All Products</h2>
            <p>Explore the full Saffair range for home, car, and commercial spaces.</p>
          </div>
        </Reveal>

        <div className="pp-product-grid">
          {productCards.map((product, i) => (
            <Reveal key={product.id} delay={(i % 5) * 0.04} className="pp-product-card">
              <div className="pp-card-media">
                <img
                  src={product.image}
                  alt={product.shortName || product.name}
                  loading="lazy"
                />
              </div>
              <div className="pp-card-body">
                <h3>{product.shortName || product.name}</h3>
                <p>{product.blurb}</p>
                <div className="pp-card-tags">
                  {product.tags.map((tag) => (
                    <span key={tag} className="pp-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="pp-view-link"
                  onClick={() => onViewDetails?.(product.id)}
                >
                  View Details <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
