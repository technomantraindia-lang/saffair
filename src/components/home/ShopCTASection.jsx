import { Reveal } from '../ui/Reveal'
import { shopFeatured, getProduct } from '../../data/content'

export default function ShopCTASection() {
  const items = shopFeatured.map((s) => ({
    ...s,
    product: getProduct(s.productId),
  }))

  return (
    <section className="section-full mila-shop-cta" id="contact">
      <div className="section-inner">
        <Reveal className="section-header center">
          <span className="section-eyebrow">Shop SAFFAIR</span>
          <h2 className="section-title">Bring SAFFAIR into your airspace.</h2>
          <p className="section-desc">Every breath counts. Start with the product that fits your space.</p>
        </Reveal>

        <div className="mila-shop-grid">
          {items.map(({ product, cta }) => product && (
            <Reveal key={product.id} className="mila-shop-card">
              <div className="mila-shop-img">
                <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
              </div>
              <div className="mila-shop-body">
                <span>{product.category}</span>
                <h3>{product.shortName}</h3>
                <p>{product.tagline}</p>
                <a href={`mailto:info@saffair.in`} className="btn btn-dark">{cta}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
