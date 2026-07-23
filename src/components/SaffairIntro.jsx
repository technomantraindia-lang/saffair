import { useEffect, useState } from 'react'
import './SaffairIntro.css'

const INTRO_DURATION = 4800
const LOGO_SRC = '/assets/logo/JPG%20PNG/saffair-mark.png'

const PARTS = [
  { type: 'letter', char: 'S', i: 0 },
  { type: 'letter', char: 'A', i: 1 },
  { type: 'letter', char: 'F', i: 2 },
  { type: 'letter', char: 'F', i: 3 },
  { type: 'letter', char: 'A', i: 4 },
  { type: 'logo', i: 5 },
  { type: 'letter', char: 'R', i: 6 },
]

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return true
}

export default function SaffairIntro({ onFinish }) {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro)
  const [useCssMark, setUseCssMark] = useState(false)

  useEffect(() => {
    if (!showIntro) {
      onFinish?.()
      return undefined
    }

    document.documentElement.classList.add('saffair-intro-lock')

    const preload = new Image()
    preload.decoding = 'async'
    preload.src = LOGO_SRC

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      document.documentElement.classList.remove('saffair-intro-lock')
      document.body.style.overflow = previousOverflow
      setShowIntro(false)
      onFinish?.()
    }

    const timer = window.setTimeout(finish, INTRO_DURATION)

    return () => {
      window.clearTimeout(timer)
      document.documentElement.classList.remove('saffair-intro-lock')
      document.body.style.overflow = previousOverflow
    }
  }, [showIntro, onFinish])

  const closeIntro = () => {
    document.documentElement.classList.remove('saffair-intro-lock')
    document.body.style.overflow = ''
    setShowIntro(false)
    onFinish?.()
  }

  if (!showIntro) return null

  return (
    <div className="saffair-intro" role="dialog" aria-label="Saffair introduction" aria-modal="true">
      <button type="button" className="saffair-skip" onClick={closeIntro}>
        Skip
      </button>

      <div className="saffair-intro-stage">
        <h1 className="saffair-word" aria-label="SAFFAIR">
          {PARTS.map((part) =>
            part.type === 'logo' ? (
              <span
                key="logo"
                className="saffair-logo"
                style={{ '--i': part.i }}
                aria-hidden="true"
              >
                {!useCssMark ? (
                  <img
                    src={LOGO_SRC}
                    alt=""
                    className="saffair-logo-img"
                    width={160}
                    height={160}
                    decoding="sync"
                    fetchPriority="high"
                    draggable={false}
                    onError={() => setUseCssMark(true)}
                  />
                ) : (
                  <span className="saffair-logo-fallback" />
                )}
              </span>
            ) : (
              <span
                key={`${part.char}-${part.i}`}
                className="saffair-letter"
                style={{ '--i': part.i }}
              >
                {part.char}
              </span>
            ),
          )}
        </h1>
      </div>
    </div>
  )
}
