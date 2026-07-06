import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, TextReveal } from '../ui/Reveal'
import { roomScenarios, getProduct, getProductImage } from '../../data/content'

export default function RoomScenariosSection() {
  const [active, setActive] = useState(0)
  const scenario = roomScenarios[active]
  const product = getProduct(scenario.productId)
  const img = getProductImage(product, scenario.imageKey)

  return (
    <section className="section-full mila-rooms">
      <div className="section-inner">
        <TextReveal
          text={'Beautifully crafted\nand looks great in\nevery room.'}
          className="mila-rooms-title"
        />

        <div className="mila-rooms-tabs">
          {roomScenarios.map((r, i) => (
            <button
              key={r.id}
              type="button"
              className={`mila-rooms-tab ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={scenario.id}
          className="mila-rooms-stage"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mila-rooms-visual">
            {img && (
              <motion.img
                src={img}
                alt={product?.name || ''}
                loading="lazy"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </div>
          <Reveal className="mila-rooms-copy" direction="left">
            <h3>{scenario.title}</h3>
            <p>{scenario.body}</p>
            <a href="#products" className="btn btn-dark btn-sm">Explore {product?.shortName}</a>
          </Reveal>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
