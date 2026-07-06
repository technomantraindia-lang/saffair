import { Stagger, StaggerItem } from '../ui/Reveal'
import { featureTiles, getProduct, getProductImage } from '../../data/content'

export default function FeatureTilesSection() {
  return (
    <section className="section-full mila-features" id="technology">
      <div className="section-inner">
        <div className="section-header center">
          <span className="section-eyebrow">Technology</span>
          <h2 className="section-title">
            Built to perform.
            <br />
            <em>Designed to fit in.</em>
          </h2>
        </div>

        <Stagger className="mila-feature-grid">
          {featureTiles.map((tile) => {
            const product = getProduct(tile.productId)
            const img = getProductImage(product, tile.imageKey)
            return (
              <StaggerItem key={tile.title}>
                <article className="mila-feature-tile">
                  <div className="mila-feature-tile-img">
                    {img && <img src={img} alt="" loading="lazy" decoding="async" />}
                  </div>
                  <h3>{tile.title}</h3>
                  <p>{tile.body}</p>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
