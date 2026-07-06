import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxWatermark({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <div ref={ref} className={`parallax-watermark-wrap ${className}`} aria-hidden="true">
      <motion.span className="parallax-watermark" style={{ x }}>
        {text}
      </motion.span>
    </div>
  )
}
