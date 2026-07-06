import { Reveal, TextReveal } from '../ui/Reveal'
import ParallaxWatermark from '../ui/ParallaxWatermark'
import { brand, products } from '../../data/content'

export default function BrandMoment() {
  const showcase = products.filter((p) =>
    ['pure-430-v1', 'pure-100', 'mist-160'].includes(p.id),
  )

  return (
    <section className="section-full mila-brand-moment" id="about">
      <ParallaxWatermark text={brand.name} />
      <div className="section-inner">
        <Reveal className="mila-brand-moment-head">
          <span className="section-eyebrow">Say hello to</span>
          <TextReveal text={brand.name} className="mila-brand-wordmark" as="h2" />
          <p>
            Your partner for a cleaner, healthier home. {brand.tagline} - India&apos;s complete air brand.
          </p>
        </Reveal>
        <div className="mila-brand-products">
          {showcase.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="mila-brand-product">
              <img src={p.image} alt={p.shortName} loading="lazy" decoding="async" />
              <span>{p.shortName}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
