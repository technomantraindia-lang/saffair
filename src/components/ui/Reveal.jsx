import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-100px' })

  const offsets = {
    up: { y: 72, x: 0, scale: 1 },
    down: { y: -72, x: 0, scale: 1 },
    left: { x: 72, y: 0, scale: 1 },
    right: { x: -72, y: 0, scale: 1 },
    scale: { x: 0, y: 40, scale: 0.9 },
  }

  const { x, y, scale } = offsets[direction] || offsets.up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      animate={isInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, x, y, scale }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function TextReveal({ text, className = '', as: Tag = 'h2', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const lines = text.split('\n')

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, li) => (
        <span key={li} className="text-reveal-line-wrap">
          {line.split(' ').map((word, wi) => (
            <motion.span
              key={`${li}-${wi}`}
              className="text-reveal-word"
              initial={{ opacity: 0, y: 48, rotateX: -40 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: delay + (li * 4 + wi) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  )
}

export function ScrollParallax({ children, className = '', offset = 80, scale = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  const s = useTransform(scrollYProgress, [0, 0.5, 1], scale ? [0.92, 1, 0.92] : [1, 1, 1])

  return (
    <motion.div ref={ref} className={className} style={{ y, scale: scale ? s : 1 }}>
      {children}
    </motion.div>
  )
}

export function CountUp({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 })
  const rounded = useTransform(spring, (v) => {
    const num = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()
    return `${prefix}${num}${suffix}`
  })

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  return <motion.span ref={ref} className={className}>{rounded}</motion.span>
}

export function Stagger({ children, className = '', stagger = 0.12 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 56, scale: 0.95 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function ScrollScaleSection({ children, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.3, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 1])
  const y = useTransform(scrollYProgress, [0, 0.5], [80, 0])

  return (
    <motion.section
      ref={ref}
      className={className}
      style={{ opacity, scale, y }}
    >
      {children}
    </motion.section>
  )
}
