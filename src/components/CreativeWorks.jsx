import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionHeading } from './Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { creativeWorks } from '../data/resume'

const EASE = [0.22, 1, 0.36, 1]
const CATEGORIES = ['All', ...new Set(creativeWorks.map((w) => w.category))]

const IconPlay = (p) => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M7 4.8v14.4a1 1 0 0 0 1.53.85l12-7.2a1 1 0 0 0 0-1.7l-12-7.2A1 1 0 0 0 7 4.8Z" />
  </svg>
)

const IconClock = (p) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
)

const IconClose = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true" {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export default function CreativeWorks() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const closeRef = useRef(null)
  const videoRef = useRef(null)
  const lastFocus = useRef(null)

  const visible = filter === 'All' ? creativeWorks : creativeWorks.filter((w) => w.category === filter)

  const open = (work, e) => {
    lastFocus.current = e?.currentTarget ?? document.activeElement
    setActive(work)
  }

  const close = useCallback(() => {
    setActive(null)
    const el = lastFocus.current
    if (el && typeof el.focus === 'function') requestAnimationFrame(() => el.focus())
  }, [])

  /* Lock page scroll, start playback, focus the close button and close on Escape while a video is open */
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    root.classList.add('work-modal-open')
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    videoRef.current?.play().catch(() => {})
    return () => {
      root.classList.remove('work-modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close])

  const cardMotion = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 36, scale: 0.97 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.65, delay: (i % 3) * 0.08, ease: EASE },
        }

  return (
    <section id="creative-works" className="section works-section">
      <div className="container">
        <SectionHeading
          className="works-heading"
          eyebrow="My Creative Works"
          title="Turning Ideas Into"
          highlight="Visual Stories."
          sub="A collection of creative edits, visual storytelling and digital content."
        />

        <div className="works-filters" role="group" aria-label="Filter videos by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`work-filter ${filter === c ? 'active' : ''}`}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* The grid is keyed by the filter, so each category change replays the staggered entrance. */}
        <motion.div key={filter} className="works-grid">
          {visible.map((w, i) => (
            <motion.div key={w.id} className="work-item" {...cardMotion(i)}>
              <article className="work-card glass">
                <button
                  type="button"
                  className="work-thumb"
                  onClick={(e) => open(w, e)}
                  aria-label={`Play video: ${w.title}`}
                >
                  <img src={w.poster} alt="" loading="lazy" decoding="async" />
                  <span className="work-thumb-shade" aria-hidden="true" />
                  <span className="work-play" aria-hidden="true">
                    <IconPlay />
                  </span>
                  <span className="work-duration" aria-hidden="true">
                    <IconClock />
                    {w.duration}
                  </span>
                </button>

                <div className="work-body">
                  <span className="work-cat">{w.category}</span>
                  <h3 className="work-title">{w.title}</h3>
                  <p className="work-desc">{w.description}</p>
                </div>
              </article>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="work-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} video player`}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <motion.div
              className="work-modal-panel"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.38, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                className="work-modal-close"
                onClick={close}
                aria-label="Close video player"
              >
                <IconClose />
              </button>

              <div className="work-modal-stage">
                <video
                  key={active.video}
                  ref={videoRef}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  poster={active.poster}
                >
                  <source src={active.video} type="video/mp4" />
                </video>
              </div>

              <div className="work-modal-info">
                <span className="work-cat">{active.category}</span>
                <h3 className="work-modal-title">{active.title}</h3>
                <p className="work-modal-desc">{active.description}</p>
                <span className="work-modal-duration">
                  <IconClock />
                  {active.duration}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
