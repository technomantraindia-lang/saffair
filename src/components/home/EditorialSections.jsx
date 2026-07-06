import { Reveal } from '../ui/Reveal'
import { editorialBlocks, getProduct, getProductImage } from '../../data/content'

export default function EditorialSections() {
  return (
    <>
      {editorialBlocks.map((block) => {
        const product = getProduct(block.productId)
        const img = getProductImage(product, block.imageKey)
        return (
          <section
            key={block.id}
            className={`section-full mila-editorial ${block.reverse ? 'mila-editorial--reverse' : ''}`}
          >
            <div className="mila-editorial-inner">
              <Reveal className="mila-editorial-copy" direction={block.reverse ? 'right' : 'left'}>
                <span className="section-eyebrow">{block.eyebrow}</span>
                <h2>{block.title}</h2>
                <p>{block.body}</p>
                <a href="#products" className="mila-link">Learn more</a>
              </Reveal>
              <Reveal className="mila-editorial-visual" delay={0.1} direction={block.reverse ? 'left' : 'right'}>
                {img && (
                  <div className="mila-editorial-frame">
                    <img src={img} alt={product?.name || ''} loading="lazy" decoding="async" />
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        )
      })}
    </>
  )
}
