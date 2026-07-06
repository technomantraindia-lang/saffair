import { useRef, useEffect, useState } from 'react'

export function useParallax(factor = 0.5) {
  const ref = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        const scrollY = window.scrollY
        const elementTop = rect.top + scrollY
        const windowHeight = window.innerHeight
        
        if (elementTop < scrollY + windowHeight && elementTop + rect.height > scrollY) {
          const distanceFromCenter = (scrollY + windowHeight / 2 - elementTop - rect.height / 2)
          setOffset(distanceFromCenter * factor)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [factor])

  return { ref, offset }
}
