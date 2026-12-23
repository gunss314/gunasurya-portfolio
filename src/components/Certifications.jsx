import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal, { SectionHeading } from './Reveal'
import TiltCard from './TiltCard'
import { certifications } from '../data/resume'

const IconEye = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const IconExpand = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
)

const IconCalendar = (p) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>
)

const IconClose = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true" {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export default function Certifications() {
  const [active, setActive] = useState(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  const open = (i, e) => {
    lastFocus.current = e?.currentTarget ?? document.activeElement
    setActive(i)
  }

  const close = useCallback(() => {
    setActive(null)
    const el = lastFocus.current
    if (el && typeof el.focus === 'function') requestAnimationFrame(() => el.focus())
  }, [])

  /* Lock page scroll, focus the close button and close on Escape while the preview is open */
  useEffect(() => {
    if (active === null) return
    const root = document.documentElement
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    root.classList.add('cert-modal-open')
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      root.classList.remove('cert-modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close])

  const current = active !== null ? certifications[active] : null

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading
          className="certs-heading"
          eyebrow="Certifications & Achievements"
          title="Credentials that keep me"
          highlight="sharp."
          sub="Verified certificates I have earned across digital marketing, SEO, content, AI marketing, and cloud fundamentals."
        />

        <div className="certs-grid">
          {certifications.map((c, i) => {
            const meta = c.date || c.validUntil
            return (
              <Reveal key={c.title} delay={(i % 3) * 0.09} y={36} blur className="cert-item">
                <TiltCard as="article" className="cert-card glass" max={7} style={{ '--cert-i': i }}>
                  <button
                    type="button"
                    className="cert-thumb"
                    onClick={(e) => open(i, e)}
                    aria-label={`Preview certificate: ${c.title}`}
                  >
                    <span className="cert-thumb-inner">
                      <img src={c.image} alt={`${c.title} certificate issued by ${c.issuer}`} loading="lazy" decoding="async" />
                    </span>
                    <span className="cert-thumb-veil" aria-hidden="true">
                      <span className="cert-zoom">
                        <IconExpand /> Preview
                      </span>
                    </span>
                  </button>

                  <div className="cert-body">
                    <div className="cert-info">
                      <h3 className="cert-title">{c.title}</h3>
                      <p className="cert-issuer">{c.issuer}</p>
                      {meta && (
                        <p className="cert-date">
                          <IconCalendar />
                          <span>{meta}</span>
                        </p>
                      )}
                    </div>
                    <button type="button" className="cert-view" onClick={(e) => open(i, e)}>
                      <IconEye /> View Certificate
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} certificate preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <motion.div
              className="cert-modal-panel"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button ref={closeRef} type="button" className="cert-modal-close" onClick={close} aria-label="Close certificate preview">
                <IconClose />
              </button>

              <div className="cert-modal-stage">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={`${current.title} certificate issued by ${current.issuer}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="cert-modal-info">
                <div>
                  <h3 className="cert-modal-title">{current.title}</h3>
                  <p className="cert-modal-issuer">{current.issuer}</p>
                </div>
                {(current.date || current.validUntil) && (
                  <span className="cert-modal-date">
                    <IconCalendar />
                    {current.date || current.validUntil}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
