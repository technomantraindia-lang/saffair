const strokeProps = {
  fill: 'none',
  stroke: '#08D9C6',
  strokeWidth: 3.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const icons = {
  flag: (
    <g {...strokeProps}>
      <path d="M27 78V18" />
      <path d="M28 20H66L58 32L66 44H28" />
    </g>
  ),
  bulb: (
    <g {...strokeProps}>
      <path d="M48 14C35.9 14 26 23.5 26 35.3C26 43 30 49.2 35.8 53.7C38 55.4 39.2 57.8 39.2 60.5V62H56.8V60.5C56.8 57.8 58 55.4 60.2 53.7C66 49.2 70 43 70 35.3C70 23.5 60.1 14 48 14Z" />
      <path d="M39.5 70H56.5" />
      <path d="M42.5 78H53.5" />
      <path d="M48 24V31" />
      <path d="M37.5 35.5H31.5" />
      <path d="M64.5 35.5H58.5" />
      <path d="M42.2 46.5H53.8" />
    </g>
  ),
  target: (
    <g {...strokeProps}>
      <circle cx="45" cy="51" r="23" />
      <circle cx="45" cy="51" r="13" />
      <circle cx="45" cy="51" r="4" />
      <path d="M56 40L74 22" />
      <path d="M65 23H75V33" />
      <path d="M57 39H67" />
      <path d="M57 39V29" />
    </g>
  ),
  eye: (
    <g {...strokeProps}>
      <path d="M13 48C22.5 32 34.2 24 48 24C61.8 24 73.5 32 83 48C73.5 64 61.8 72 48 72C34.2 72 22.5 64 13 48Z" />
      <circle cx="48" cy="48" r="12" />
      <circle cx="48" cy="48" r="4" />
      <path d="M81 28L74 35" />
      <path d="M22 68L15 75" />
    </g>
  ),
  rocket: (
    <g {...strokeProps}>
      <path d="M58 14C45.5 17.8 35.7 26.5 29 40L20 41L16 56L31 52L44 65L40 80L55 76L56 67C69.5 60.3 78.2 50.5 82 38C75.5 35.5 69.8 29.8 67.4 23.5C64.5 18.8 62.1 16.1 58 14Z" />
      <circle cx="57" cy="39" r="7" />
      <path d="M29 55L18 66" />
      <path d="M39 65L29 75" />
      <path d="M24 60L20 64" />
    </g>
  ),
}

export function JourneyIcon({ name, title }) {
  const content = icons[name]
  if (!content) return null

  const filterId = `journey-glow-${name}`

  return (
    <svg
      className="about-journey-svg"
      viewBox="0 0 96 96"
      width="64"
      height="64"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
      overflow="visible"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <filter
          id={filterId}
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Scale down so stroke + glow never touch the edges */}
      <g transform="translate(48 48) scale(0.72) translate(-48 -48)" filter={`url(#${filterId})`}>
        {content}
      </g>
    </svg>
  )
}
