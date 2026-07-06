import { useReducedMotion } from 'framer-motion'

export default function MarqueeBand({
  items,
  className = '',
  reverse = false,
  speed = 35,
}) {
  const reduced = useReducedMotion()
  const track = [...items, ...items]

  return (
    <div className={`marquee-band ${className}`} aria-hidden="true">
      <div
        className={`marquee-band-track ${reverse ? 'marquee-band-track--reverse' : ''}`}
        style={{
          '--marquee-duration': reduced ? '0s' : `${speed}s`,
        }}
      >
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee-band-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
