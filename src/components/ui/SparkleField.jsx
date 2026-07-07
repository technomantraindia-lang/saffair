const SPARKLES = [
  { top: '12%', left: '8%', delay: '0s', size: '1.1rem' },
  { top: '28%', left: '92%', delay: '1.2s', size: '0.9rem' },
  { top: '68%', left: '6%', delay: '2.4s', size: '1rem' },
  { top: '82%', left: '88%', delay: '0.8s', size: '1.2rem' },
  { top: '45%', left: '50%', delay: '1.8s', size: '0.85rem' },
  { top: '18%', left: '72%', delay: '3s', size: '1rem' },
]

export default function SparkleField({ className = '' }) {
  return (
    <div className={`sparkle-field ${className}`} aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            display: 'inline-block',
            animationDelay: s.delay,
          }}
        >
          <img 
            src="/assets/logo/SVG/V2.0.svg" 
            alt="Saffair Symbol" 
            style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.7 }} 
          />
        </span>
      ))}
    </div>
  )
}
