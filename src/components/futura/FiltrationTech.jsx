import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal, CountUp, Stagger, StaggerItem } from '../ui/Reveal'
import { filterLayers, pollutants, aqiData } from '../../data/futuraContent'
import { getProduct } from '../../data/content'

export default function FiltrationTech() {
  const [active, setActive] = useState(0)
  const product = getProduct('pure-430-v1')
  const layer = filterLayers[active]

  return (
    <section className="futura-filtration-section" id="filtration">
      <div className="filtration-bg-orbs" aria-hidden="true">
        <span className="filtration-orb filtration-orb-1" />
        <span className="filtration-orb filtration-orb-2" />
        <span className="filtration-grid-lines" />
      </div>

      <div className="section-inner futura-filtration-inner">
        <div className="filtration-layout">
          <div className="filtration-left-col">
            <Reveal>
              <span className="filtration-eyebrow">Beyond Filtration</span>
              <h2 className="filtration-title">
                Intelligent Technology.
                <br />
                <span className="futura-text-glow">Healthier Living.</span>
              </h2>
              <p className="filtration-desc">
                Our advanced multi-layer filtration removes pollutants, allergens, and
                harmful particles while smart sensors automatically adapt to your air quality.
              </p>

              <div className="filtration-mini-stats">
                <div className="filtration-mini-stat">
                  <strong>
                    <CountUp value={99.97} suffix="%" decimals={2} />
                  </strong>
                  <span>Capture Rate</span>
                </div>
                <div className="filtration-mini-stat">
                  <strong>
                    <CountUp value={0.3} suffix="um" decimals={1} />
                  </strong>
                  <span>Particle Size</span>
                </div>
                <div className="filtration-mini-stat">
                  <strong>
                    <CountUp value={aqiData.value} />
                  </strong>
                  <span>Live AQI</span>
                </div>
              </div>

              <a href="#insights" className="filtration-cta-btn">
                <span>Discover Our Technology</span>
                <span className="cta-arrow-circle" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </Reveal>
          </div>

          <div className="filtration-right-col">
            <div className="filtration-stage">
              <div className="filtration-hud" aria-hidden="true">
                <span className="filtration-ring filtration-ring-a" />
                <span className="filtration-ring filtration-ring-b" />
                <span className="filtration-ring filtration-ring-c" />
              </div>

              {product && (
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="filtration-product"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <motion.div
                className="filtration-badge"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                H13 HEPA
              </motion.div>

              <div className="filtration-aqi-chip">
                <span>LIVE AQI</span>
                <strong>
                  <CountUp value={aqiData.value} />
                </strong>
                <em>{aqiData.status}</em>
              </div>
            </div>

            <div className="filtration-layers">
              {filterLayers.map((item, i) => (
                <button
                  key={item.step}
                  type="button"
                  className={`filtration-layer-btn ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="filtration-layer-num">{item.step}</span>
                  <span className="filtration-layer-text">
                    <strong>{item.title}</strong>
                    <small>{item.desc}</small>
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={layer.step}
                className="filtration-layer-detail"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <span>Active Stage</span>
                <h3>
                  Phase {layer.step}: {layer.title}
                </h3>
                <p>{layer.desc}</p>
              </motion.div>
            </AnimatePresence>

            <Stagger className="filtration-pollutant-row" stagger={0.08}>
              {pollutants.map((p) => (
                <StaggerItem key={p.id}>
                  <span className="filtration-pollutant-chip">
                    <i>{p.emoji}</i>
                    {p.label}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
