import { motion } from 'framer-motion'
import { Reveal, TextReveal } from '../ui/Reveal'

const PERKS = [
  {
    id: 'ship',
    title: 'Free Shipping',
    body: 'Pan-India delivery on every order',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v10H3V7zM14 10h4l3 3v4h-7V10z" />
        <circle cx="7.5" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
  {
    id: 'warranty',
    title: '2 Year Warranty',
    body: 'Full coverage on manufacturing defects',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'support',
    title: '24/7 Support',
    body: 'Expert help whenever you need it',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a7 7 0 00-7 7v2a3 3 0 003 3h1v-6H7a5 5 0 0110 0h-2v6h1a3 3 0 003-3v-2a7 7 0 00-7-7z" />
        <path strokeLinecap="round" d="M12 21v-2" />
      </svg>
    ),
  },
]

export default function FuturaCTA() {
  return (
    <section className="futura-cta" id="contact">
      <div className="futura-cta-atmosphere" aria-hidden="true">
        <span className="futura-cta-orb futura-cta-orb-a" />
        <span className="futura-cta-orb futura-cta-orb-b" />
        <span className="futura-cta-ring futura-cta-ring-a" />
        <span className="futura-cta-ring futura-cta-ring-b" />
        <span className="futura-cta-grid" />
      </div>

      <div className="section-inner futura-cta-inner">
        <Reveal className="futura-cta-copy">
          <span className="futura-cta-eyebrow">Join the Clean Air Movement</span>
          <TextReveal
            text={'Breathe Pure.\nStay Ahead.'}
            className="futura-cta-title"
            as="h2"
          />
          <p className="futura-cta-lead">
            Every Breath Counts. Make it pure with SAFFAIR - intelligent purification
            engineered for Indian homes, offices, and every space you breathe in.
          </p>

          <div className="futura-cta-actions">
            <motion.a
              href="#products"
              className="futura-cta-primary"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Your Clean Air Journey
              <span className="futura-cta-primary-arrow" aria-hidden="true">
                &rarr;
              </span>
            </motion.a>
            <motion.a
              href="#filtration"
              className="futura-cta-secondary"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Technology
            </motion.a>
          </div>
        </Reveal>

        <div className="futura-cta-perks">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.id} delay={0.1 + i * 0.1} direction="scale">
              <article className="futura-cta-perk">
                <div className="futura-cta-perk-icon">{perk.icon}</div>
                <div>
                  <h3>{perk.title}</h3>
                  <p>{perk.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
