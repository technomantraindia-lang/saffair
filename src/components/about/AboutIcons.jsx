export function AboutIcon({ name, className = '' }) {
  const icons = {
    filter: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 5h16l-6 7v6l-4 2v-8L4 5z" />
      </svg>
    ),
    design: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path strokeLinecap="round" d="M8 12h8M12 8v8" />
      </svg>
    ),
    wellness: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M12 20s-7-4.3-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.7-7 10-7 10z" />
      </svg>
    ),
    origin: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    flag: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21V4h10l-1.5 3.5L15 11H5" />
      </svg>
    ),
    bulb: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M9 18h6M10 21h4" />
        <path strokeLinecap="round" d="M12 3a6 6 0 00-3.5 10.7c.7.6 1.1 1.3 1.2 2.3h4.6c.1-1 .5-1.7 1.2-2.3A6 6 0 0012 3z" />
      </svg>
    ),
    target: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v3M22 12h-3M12 22v-3M2 12h3" />
      </svg>
    ),
    begin: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    ),
    purpose: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M12 3v18M5 10l7-7 7 7" />
      </svg>
    ),
    vision: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
    rocket: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c3 2 5 6 5 10l-2.5 1.5L13 18h-2l-1.5-3.5L7 13c0-4 2-8 5-10z" />
        <path strokeLinecap="round" d="M9.5 14.5L8 19l3-1.5M14.5 14.5L16 19l-3-1.5" />
        <circle cx="12" cy="10" r="1.2" />
      </svg>
    ),
    journey: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 18c4-8 12-8 16 0" />
        <circle cx="8" cy="12" r="2" />
        <circle cx="16" cy="10" r="2" />
      </svg>
    ),
    ai: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path strokeLinecap="round" d="M9 9h6v6H9z" />
      </svg>
    ),
    smartAir: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M24 8c-5.2 0-9.4 3.9-9.4 8.8 0 3.4 1.9 6.3 4.7 7.7v2.7h9.4v-2.7c2.8-1.4 4.7-4.3 4.7-7.7C33.4 11.9 29.2 8 24 8z" />
        <path strokeLinecap="round" d="M20.5 32.8h7M21.8 36.5h4.4" />
        <circle cx="24" cy="18.5" r="2.2" />
        <path strokeLinecap="round" d="M24 11.5v2.2M17.8 15.2l1.6 1.6M30.2 15.2l-1.6 1.6" />
      </svg>
    ),
    filtration: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
        <circle cx="24" cy="24" r="4.2" />
        <circle cx="24" cy="12.5" r="3" />
        <circle cx="24" cy="35.5" r="3" />
        <circle cx="14" cy="18.2" r="3" />
        <circle cx="34" cy="18.2" r="3" />
        <circle cx="14" cy="29.8" r="3" />
        <circle cx="34" cy="29.8" r="3" />
      </svg>
    ),
    quietWave: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M22 14L14 20H9v8h5l8 6V14z" />
        <path strokeLinecap="round" d="M28.5 19.5c1.8 1.6 1.8 7.4 0 9" />
        <path strokeLinecap="round" d="M32.8 16c3.2 2.8 3.2 13.2 0 16" />
        <path strokeLinecap="round" d="M37 12.5c4.6 4 4.6 19 0 23" />
      </svg>
    ),
    energyBolt: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M26.5 8L14 26h9l-1.5 14L36 22h-9.5L26.5 8z" />
      </svg>
    ),
    carReady: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 28l3.2-8.5c.5-1.4 1.8-2.3 3.3-2.3h15c1.5 0 2.8.9 3.3 2.3L38 28" />
        <path strokeLinecap="round" d="M8 28h32v5.5c0 1.4-1.1 2.5-2.5 2.5H10.5C9.1 36 8 34.9 8 33.5V28z" />
        <circle cx="15.5" cy="33.5" r="2.2" />
        <circle cx="32.5" cy="33.5" r="2.2" />
        <path strokeLinecap="round" d="M18 22.5h12" />
      </svg>
    ),
    quiet: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M11 5L6 9H3v6h3l5 4V5z" />
        <path strokeLinecap="round" d="M16 10l4 4M20 10l-4 4" />
      </svg>
    ),
    energy: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L5 13h6l-1 9 8-11h-6l1-9z" />
      </svg>
    ),
    ready: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 16l2-6h12l2 6M7 16v2m10-2v2" />
        <circle cx="8" cy="18" r="1.5" />
        <circle cx="16" cy="18" r="1.5" />
      </svg>
    ),
    polluted: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="8" cy="10" r="2" />
        <circle cx="14" cy="8" r="1.5" />
        <circle cx="16" cy="14" r="2" />
        <circle cx="10" cy="16" r="1.2" />
      </svg>
    ),
    pre: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M5 7h14M5 12h14M5 17h14" />
      </svg>
    ),
    hepa: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path strokeLinecap="round" d="M8 8h8M8 12h8M8 16h8" />
      </svg>
    ),
    carbon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M7 6h10v12H7z" />
        <path strokeLinecap="round" d="M10 9h4M10 12h4M10 15h4" />
      </svg>
    ),
    sensor: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </svg>
    ),
    clean: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 12c3-4 5-4 8 0s5 4 8 0" />
        <path strokeLinecap="round" d="M4 17c3-4 5-4 8 0s5 4 8 0" />
      </svg>
    ),
    particles: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="7" cy="8" r="1.5" />
        <circle cx="12" cy="6" r="1" />
        <circle cx="17" cy="9" r="1.5" />
        <circle cx="9" cy="14" r="1.2" />
        <circle cx="15" cy="15" r="1.4" />
      </svg>
    ),
    airflow: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 8c4 0 4-3 8-3s4 3 8 3M4 13c4 0 4-3 8-3s4 3 8 3M4 18c4 0 4-3 8-3s4 3 8 3" />
      </svg>
    ),
    spaces: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 10.5L12 4l8 6.5V20H4V10.5z" />
      </svg>
    ),
    minimal: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <rect x="6" y="4" width="12" height="16" rx="3" />
      </svg>
    ),
    style: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M12 3l2 6h6l-5 4 2 6-5-3.5L7 19l2-6-5-4h6l2-6z" />
      </svg>
    ),
    controls: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="16" r="2" />
        <path strokeLinecap="round" d="M4 8h2M10 8h10M4 16h10M18 16h2" />
      </svg>
    ),
    craft: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 18l7-14h2l7 14H4z" />
        <path strokeLinecap="round" d="M8 12h8" />
      </svg>
    ),
    home: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" d="M4 10.5L12 4l8 6.5V20H4V10.5z" />
      </svg>
    ),
    floorplan: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
        <path strokeLinecap="round" d="M3.5 12h17M12 12v8.5M12 3.5v4.5" />
      </svg>
    ),
    lungs: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4M12 12c-1.2 0-2.2-.4-3-1.2C7.8 9.5 6.2 9 4.8 9.6 3.5 10.2 3 11.6 3.4 13c.7 2.5 2.4 4.6 4.6 5.6 1 .5 2.1-.2 2.1-1.3V12"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12c1.2 0 2.2-.4 3-1.2C16.2 9.5 17.8 9 19.2 9.6c1.3.6 1.8 2 1.4 3.4-.7 2.5-2.4 4.6-4.6 5.6-1 .5-2.1-.2-2.1-1.3V12"
        />
      </svg>
    ),
    carFront: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 15.5l1.2-4.2A2.5 2.5 0 018.6 9.5h6.8a2.5 2.5 0 012.4 1.8l1.2 4.2"
        />
        <path strokeLinecap="round" d="M4 15.5h16v2.2a1.8 1.8 0 01-1.8 1.8H5.8A1.8 1.8 0 014 17.7v-2.2z" />
        <circle cx="7.5" cy="17.2" r="1" />
        <circle cx="16.5" cy="17.2" r="1" />
        <path strokeLinecap="round" d="M8.5 12h7" />
      </svg>
    ),
    cube: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path strokeLinecap="round" d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    ),
    targetControl: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    diamond: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 8-7 10L5 11l7-8z" />
        <path strokeLinecap="round" d="M9.5 11.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
      </svg>
    ),
    cross: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path strokeLinecap="round" d="M7 7l10 10M17 7L7 17" />
      </svg>
    ),
  }

  return icons[name] || null
}
