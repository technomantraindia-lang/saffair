import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { heroSlides } from '../../data/content'

const SLIDE_COUNT = heroSlides.length

export default function FuturaHero() {
  const videoRef = useRef(null)
  const [active, setActive] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [duration, setDuration] = useState(0)
  const reduced = useReducedMotion()
  const slide = heroSlides[active]
  const syncingRef = useRef(false)

  const segmentLength = duration > 0 ? duration / SLIDE_COUNT : 0

  const seekToSlide = useCallback(
    (index) => {
      const video = videoRef.current
      if (!video || !segmentLength) {
        setActive(index)
        return
      }
      syncingRef.current = true
      setActive(index)
      video.currentTime = index * segmentLength + 0.05
      if (video.paused) {
        video.play().catch(() => {})
      }
      window.setTimeout(() => {
        syncingRef.current = false
      }, 250)
    },
    [segmentLength],
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const onMeta = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration)
      }
    }

    const onTime = () => {
      if (syncingRef.current || !Number.isFinite(video.duration) || video.duration <= 0) return
      const len = video.duration / SLIDE_COUNT
      const next = Math.min(SLIDE_COUNT - 1, Math.floor(video.currentTime / len))
      setActive((prev) => (prev === next ? prev : next))
    }

    video.addEventListener('loadedmetadata', onMeta)
    video.addEventListener('durationchange', onMeta)
    video.addEventListener('timeupdate', onTime)

    if (video.readyState >= 1) onMeta()

    return () => {
      video.removeEventListener('loadedmetadata', onMeta)
      video.removeEventListener('durationchange', onMeta)
      video.removeEventListener('timeupdate', onTime)
    }
  }, [])

  return (
    <section
      className="futura-hero"
      id="home"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <video
        ref={videoRef}
        className="futura-hero-video-bg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/assets/video/this_is_the_video_so_make_the.mp4" type="video/mp4" />
      </video>

      <motion.div
        className="futura-hero-overlay"
        animate={{ opacity: isHovered ? 0.76 : 0.84 }}
        transition={{ duration: 0.35 }}
      />

      <div className="futura-hero-inner section-inner">
        <div className="futura-hero-copy">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              className="futura-hero-slide-copy"
              initial={{
                opacity: 0,
                x: reduced ? 0 : -48,
                y: reduced ? 0 : 24,
                filter: reduced ? 'none' : 'blur(10px)',
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                x: reduced ? 0 : 36,
                y: reduced ? 0 : -16,
                filter: reduced ? 'none' : 'blur(8px)',
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span
                className="futura-eyebrow neon-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45 }}
              >
                {slide.eyebrow}
              </motion.span>

              <motion.h1
                className="futura-hero-title gradient-text"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.55 }}
              >
                {slide.title}
              </motion.h1>

              <motion.p
                className="futura-hero-lead"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.5 }}
              >
                {slide.subtitle}
              </motion.p>

              <motion.div
                className="futura-hero-cta"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45 }}
              >
                <motion.a
                  href={slide.ctaHref}
                  className="futura-btn futura-btn-primary btn-pulse-glow interactive-hover"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {slide.cta}
                  <span aria-hidden="true">&rarr;</span>
                </motion.a>

                {slide.secondaryCta ? (
                  <motion.a
                    href={slide.secondaryCtaHref}
                    className="futura-btn futura-btn-ghost interactive-hover"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {slide.secondaryCta}
                  </motion.a>
                ) : null}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`cards-${slide.id}`}
              className="futura-hero-cards"
              initial={{ opacity: 0, y: reduced ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -16 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <motion.div
                className="futura-glass-card glass-card-premium interactive-hover futura-hero-card-float"
                animate={
                  reduced
                    ? undefined
                    : { y: [0, -8, 0], transition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' } }
                }
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <span className="futura-pulse-dot" />
                Live Air Quality
                <small>AQI improving</small>
              </motion.div>
              <motion.div
                className="futura-glass-card glass-card-premium interactive-hover futura-hero-card-float"
                animate={
                  reduced
                    ? undefined
                    : {
                        y: [0, -6, 0],
                        transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                      }
                }
                whileHover={{ y: -10, scale: 1.02 }}
              >
                Auto Mode
                <small>AI Active</small>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="futura-hero-controls" aria-label="Hero slides">
        <div className="futura-hero-slide-indicator">
          <span>{String(active + 1).padStart(2, '0')}</span>
          <span className="futura-slide-sep">/</span>
          <span>{String(SLIDE_COUNT).padStart(2, '0')}</span>
        </div>

        <div className="futura-hero-dots" role="tablist">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-label={item.label}
              aria-selected={index === active}
              className={`futura-hero-dot${index === active ? ' is-active' : ''}`}
              onClick={() => seekToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
