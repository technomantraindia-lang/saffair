import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import filterVideo from '../../assets/video/make_the_incerse_the_quality_o.mp4'

const techItems = [
  {
    id: 1,
    title: 'Pre-Filter',
    desc: 'Captures large particles',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" d="M3 5h18M3 10h18M3 15h18M3 20h18" />
        <path strokeLinecap="round" d="M6 3v18M12 3v18M18 3v18" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'True HEPA Filter',
    desc: 'Removes 99.97% of fine particles',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18V6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2z" />
        <path strokeLinecap="round" d="M8 8h8M8 12h8M8 16h6" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Activated Carbon',
    desc: 'Eliminates odours & harmful gases',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.7 3.4 3.7.6-2.7 2.6.6 3.7-3.3-1.7-3.3 1.7.6-3.7-2.7-2.6 3.7-.6L12 3z" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Air Ionizer',
    desc: 'Refreshes and revitalizes air',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 5,
    title: 'Smart Air Sensor',
    desc: 'Monitors & auto-adjusts in real-time',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    )
  }
]

export default function FiltrationTech() {
  return (
    <section className="futura-filtration-section" id="filtration" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Video */}
      <video
        src={filterVideo}
        autoPlay
        loop
        muted
        playsInline
        className="filtration-bg-video"
      />

      <div className="section-inner futura-filtration-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div className="filtration-layout" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          {/* Left Column - Copy and CTA */}
          <div className="filtration-left-col" style={{ flex: '0 0 35%' }}>
            <Reveal>
              <span className="filtration-eyebrow">BEYOND FILTRATION</span>
              <h2 className="filtration-title">Intelligent Technology. Healthier Living.</h2>
              <p className="filtration-desc">
                Our advanced multi-layer filtration removes pollutants, allergens, and harmful particles while smart sensors automatically adapt to your air quality.
              </p>
              <a href="#insights" className="filtration-cta-btn">
                <span>Discover Our Technology</span>
                <span className="cta-arrow-circle" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}
