import { Stagger, StaggerItem } from '../ui/Reveal'
import { testimonials } from '../../data/content'

export default function TestimonialsSection() {
  return (
    <section className="section-full mila-testimonials">
      <div className="mila-testimonials-bg" aria-hidden="true" />
      <div className="section-inner">
        <div className="section-header center light">
          <span className="section-eyebrow">Community</span>
          <h2 className="section-title">Loved by air breathers across India.</h2>
        </div>

        <Stagger className="mila-testimonials-grid">
          {testimonials.map((t) => (
            <StaggerItem key={t.author}>
              <blockquote className="mila-testimonial">
                <div className="mila-stars" aria-label={`${t.rating} stars`}>
                  {'?'.repeat(t.rating)}
                </div>
                <p>&ldquo;{t.quote}&rdquo;</p>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.location}</span>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
