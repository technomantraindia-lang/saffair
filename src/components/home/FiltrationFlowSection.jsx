import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { filtrationStages } from '../../data/content'

export default function FiltrationFlowSection() {
  const [active, setActive] = useState(0)
  const stage = filtrationStages[active]

  return (
    <section className="section-full mila-flow" id="filtration">
      <div className="section-inner">
        <Reveal className="mila-flow-head">
          <span className="section-eyebrow">Filtration</span>
          <h2 className="section-title">
            Clean air is not just filtered.
            <br />
            <em>It is engineered.</em>
          </h2>
          <p className="mila-flow-lead">
            Every SAFFAIR system moves air through a precision stack - from pre-filtration
            to medical-grade H13 HEPA - so what you breathe is measurably cleaner.
          </p>
        </Reveal>

        <div className="mila-flow-stats">
          <Reveal delay={0.05}>
            <div className="mila-flow-stat">
              <strong>99.9%</strong>
              <span>Particle Capture</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mila-flow-stat">
              <strong>PM2.5</strong>
              <span>Real-Time Control</span>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mila-flow-stat">
              <strong>7</strong>
              <span>Filter Options</span>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mila-flow-stages-wrap">
        <div className="mila-flow-stages">
          {filtrationStages.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`mila-flow-stage ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="mila-flow-stage-num">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="section-inner">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            className="mila-flow-detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mila-flow-detail-label">Current Stage</span>
            <h3>
              Phase {stage.step}: {stage.title}
            </h3>
            <p>{stage.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
