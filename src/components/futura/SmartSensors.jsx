import { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal } from '../ui/Reveal'

const Product3DViewer = lazy(() => import('../product/Product3DViewer'))

const productsData = [
  {
    id: 'pure-430',
    name: 'Pure 430 V2',
    image: '/assets/products/pure-430-v2-sensor.png',
    titleLine1: 'Smarter Sensors.',
    titleLine2: 'Cleaner Decisions.',
    desc: 'Advanced multi-sensor AI continuously analyzes your environment and adjusts purification for perfect air, always.',
    leftCallouts: [
      {
        id: 'pm25',
        title: 'PM2.5 Sensor',
        desc: 'Detects fine particles as small as 0.1μm',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            <circle cx="12" cy="12" r="1" />
            <circle cx="9" cy="9" r="1" />
            <circle cx="15" cy="15" r="1" />
          </svg>
        )
      },
      {
        id: 'humidity',
        title: 'Humidity Sensor',
        desc: 'Maintains ideal humidity balance',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17M12 3c-1.207 0-3 3.656-3 6.5s1.793 6.5 3 6.5 3-3.656 3-6.5-1.793-6.5-3-6.5z" />
            <path strokeLinecap="round" d="M9 16h6" />
          </svg>
        )
      },
      {
        id: 'filter-life',
        title: 'Filter Life Monitor',
        desc: 'Tracks filter usage and lifespan',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" d="M12 3v9l5 2.5" />
          </svg>
        )
      }
    ],
    rightCallouts: [
      {
        id: 'voc',
        title: 'VOC Detection',
        desc: 'Detects harmful gases & odors',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547" />
            <path d="M12 11c1.5-1.5 2-4 2-5s-1-.5-2-1.5c-1 1-2 .5-2 1.5s.5 3.5 2 5z" />
          </svg>
        )
      },
      {
        id: 'auto-mode',
        title: 'Auto Mode',
        desc: 'AI adjusts speed for best results',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M9 12h6" />
            <circle cx="12" cy="12" r="4" />
          </svg>
        )
      },
      {
        id: 'aqi',
        title: 'Real-Time AQI',
        desc: 'Live air quality index updates',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 12h4m-4 4h6M17 8h.01M17 12h.01M17 16h.01" />
          </svg>
        )
      }
    ]
  },
  {
    id: 'pure-100',
    name: 'Pure 100',
    image: '/assets/products/pure-100.png',
    titleLine1: 'Efficient Intel.',
    titleLine2: 'Active Control.',
    desc: 'Dual-laser PM2.5 sensors provide quick feedback, keeping clean air circulating effortlessly in compact rooms.',
    leftCallouts: [
      {
        id: 'laser-pm25',
        title: 'Laser PM2.5 Sensor',
        desc: 'Optical sensors for swift detection',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5v14M12 12l5 5m-10-10l5 5" />
          </svg>
        )
      },
      {
        id: 'auto-adjust',
        title: 'Air Speed Auto',
        desc: 'Auto adjustments based on AQI',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0 -18 0" />
            <path d="M12 8v4l3 3" />
          </svg>
        )
      },
      {
        id: 'filter-countdown',
        title: 'Filter Lifespan',
        desc: 'Automated replacement countdown',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a7 7 0 00-14 0v2" />
          </svg>
        )
      }
    ],
    rightCallouts: [
      {
        id: 'color-aqi',
        title: 'Color AQI Ring',
        desc: 'Visual feedback with color index ring',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12a4 4 0 018 0" />
          </svg>
        )
      },
      {
        id: 'silent-sleep',
        title: 'Silent Sleep Mode',
        desc: 'Whisper-quiet nighttime operation',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )
      },
      {
        id: 'smart-timer',
        title: 'Smart Timer',
        desc: 'Auto shutoff timers for efficiency',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        )
      }
    ]
  },
  {
    id: 'drive-pure',
    name: 'Drive Pure 33',
    image: '/assets/products/drive-pure-33-lifestyle.png',
    model3d: '/assets/models/drive-pure-33.json',
    titleLine1: 'Portable Shield.',
    titleLine2: 'Pure Commutes.',
    desc: 'Intelligent compact sensor tracks vehicle cabin air pollution, auto-boosting fan speed to clear exhaust gas.',
    leftCallouts: [
      {
        id: 'cabin-aqi',
        title: 'Cabin AQI Sensor',
        desc: 'Tracks vehicle interior air metrics',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 8h14M5 12h14M5 16h14" />
          </svg>
        )
      },
      {
        id: 'auto-start',
        title: 'Auto Ignition',
        desc: 'Starts automatically with car engine',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      },
      {
        id: 'compact-filter',
        title: 'Carbon Shield',
        desc: 'Carbon filter absorbs highway exhaust',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        )
      }
    ],
    rightCallouts: [
      {
        id: 'usb-power',
        title: 'USB-C Powered',
        desc: 'Highly efficient energy consumption',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
          </svg>
        )
      },
      {
        id: 'gesture-control',
        title: 'Gesture Settings',
        desc: 'Wave hand to change speed limits',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 10s3-3 3-8M22 10s-3-3-3-8" />
            <path d="M12 22V9" />
          </svg>
        )
      },
      {
        id: 'quiet-motor',
        title: 'Quiet Motor Fan',
        desc: 'Whisper-quiet to keep focus on road',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9.59 4.59A2 2 0 1111 8H2m12.41 11.41A2 2 0 1113 16h9" />
          </svg>
        )
      }
    ]
  }
]

export default function SmartSensors() {
  const [activeIndex, setActiveIndex] = useState(0)
  const currentProduct = productsData[activeIndex]

  // Automatically cycle through products every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % productsData.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="sensor-intelligence-section" id="smart-sensors">
      <div className="section-inner">
        <div className="sensor-layout">
          {/* Left Column: Title, Selector & Description */}
          <div className="sensor-left-content">
            <Reveal>
              <div className="sensor-badge-row">
                <span className="sensor-section-num">02</span>
                <span className="sensor-eyebrow">SMART SENSOR INTELLIGENCE</span>
              </div>
            </Reveal>

            {/* Product Selector Buttons */}
            <Reveal>
              <div className="sensor-product-selector">
                {productsData.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`sensor-selector-pill ${activeIndex === idx ? 'active' : ''}`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Main title wraps dynamically */}
            <div className="sensor-title-wrapper">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={currentProduct.id}
                  className="sensor-title"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.45 }}
                >
                  <span className="sensor-title-line">{currentProduct.titleLine1}</span>
                  <span className="sensor-title-line sensor-title-highlight">{currentProduct.titleLine2}</span>
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Description Paragraph */}
            <div className="sensor-desc-wrapper">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentProduct.id}
                  className="sensor-desc-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  {currentProduct.desc}
                </motion.p>
              </AnimatePresence>
            </div>

            <Reveal>
              <a href="#filtration" className="sensor-learn-btn interactive-hover">
                <span>LEARN MORE</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="sensor-btn-arrow">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </Reveal>
          </div>

          {/* Center Column: Purifier image and concentric orbits */}
          <div className="sensor-center-product">
            <div className="radar-orbit-container">
              {/* Concentric glowing radar rings */}
              <div className="radar-ring ring-1"></div>
              <div className="radar-ring ring-2"></div>
              <div className="radar-ring ring-3"></div>
              <div className="radar-ring ring-4"></div>
              <div className="radar-ring ring-sweep"></div>

              {/* Central product: 3D model when available, else image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProduct.id}
                  className={`center-purifier-wrapper${currentProduct.model3d ? ' center-purifier-wrapper--3d' : ''}`}
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                  transition={{ duration: 0.5 }}
                >
                  {currentProduct.model3d ? (
                    <Suspense
                      fallback={
                        <div className="sensor-3d-loading">
                          <span className="product3d-spinner" />
                          <p>Loading 3D…</p>
                        </div>
                      }
                    >
                      <Product3DViewer
                        modelUrl={currentProduct.model3d}
                        className="sensor-product-3d"
                        autoRotate
                      />
                    </Suspense>
                  ) : (
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="sensor-product-img"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Callouts Left Column */}
          <div className="sensor-callouts-col left-callouts">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="sensor-callouts-inner"
              >
                {currentProduct.leftCallouts.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    className="sensor-card"
                    whileHover={{ scale: 1.03, y: -2 }}
                  >
                    <div className="sensor-card-corner tl"></div>
                    <div className="sensor-card-corner tr"></div>
                    <div className="sensor-card-corner bl"></div>
                    <div className="sensor-card-corner br"></div>
                    <div className="sensor-card-icon-box">
                      {c.icon}
                    </div>
                    <div className="sensor-card-text">
                      <h4 className="sensor-card-title">{c.title}</h4>
                      <p className="sensor-card-desc">{c.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Callouts Right Column */}
          <div className="sensor-callouts-col right-callouts">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="sensor-callouts-inner"
              >
                {currentProduct.rightCallouts.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    className="sensor-card"
                    whileHover={{ scale: 1.03, y: -2 }}
                  >
                    <div className="sensor-card-corner tl"></div>
                    <div className="sensor-card-corner tr"></div>
                    <div className="sensor-card-corner bl"></div>
                    <div className="sensor-card-corner br"></div>
                    <div className="sensor-card-icon-box">
                      {c.icon}
                    </div>
                    <div className="sensor-card-text">
                      <h4 className="sensor-card-title">{c.title}</h4>
                      <p className="sensor-card-desc">{c.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
