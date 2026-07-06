import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { VIDEO_SRC, products } from '../../data/content'

export default function VideoSection() {
  const [playing, setPlaying] = useState(false)
  const montage = products.slice(0, 5)

  return (
    <section className="section-full mila-video" id="video">
      <div className="section-inner">
        <Reveal className="section-header center">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">See SAFFAIR in action.</h2>
        </Reveal>
      </div>

      <Reveal className="mila-video-stage">
        <video
          className="mila-video-bg"
          autoPlay
          muted
          loop
          playsInline
          poster=""
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="mila-video-overlay" />

        <div className="mila-video-montage">
          {montage.map((p, i) => (
            <motion.img
              key={p.id}
              src={p.image}
              alt={p.shortName}
              loading="lazy"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            />
          ))}
        </div>

        {!playing ? (
          <button
            type="button"
            className="mila-play-btn"
            onClick={() => setPlaying(true)}
            aria-label="Play video"
          >
            <span>Play Film</span>
          </button>
        ) : (
          <div className="mila-video-embed">
            <iframe
              src="https://www.youtube.com/embed?listType=user_uploads&list=Saffair-india&autoplay=1"
              title="SAFFAIR"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
            <button type="button" className="mila-video-close" onClick={() => setPlaying(false)}>Close</button>
          </div>
        )}
      </Reveal>
    </section>
  )
}
