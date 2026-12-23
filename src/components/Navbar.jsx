import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '../data/resume'
import { THEMES, useTheme } from '../theme/ThemeContext'
import { IconPalette, IconCheck } from './icons'

const listV = { hidden: { opacity: 1 }, show: { opacity: 1, transition: { staggerChildren: 0.045, delayChildren: 0.05 } } }
const itemV = { hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } } }
/* A section becomes active when its top edge reaches this line, just below the fixed navbar. */
const ACTIVE_LINE = 120

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const themeBtnRef = useRef(null)
  const { theme, selectTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      let current = navLinks[0].id
      if (atBottom) {
        /* The last section is shorter than the viewport, so the page end activates it. */
        current = navLinks[navLinks.length - 1].id
      } else {
        for (const l of navLinks) {
          const el = document.getElementById(l.id)
          if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) current = l.id
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Close the mobile menu when the viewport widens
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  // Close the theme panel with Escape
  useEffect(() => {
    if (!themeOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setThemeOpen(false)
        if (themeBtnRef.current) themeBtnRef.current.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [themeOpen])

  const chooseTheme = (id) => {
    selectTheme(id)
    setThemeOpen(false)
  }

  return (
    <>
      <header className="nav-wrap">
        <nav className={`nav ${scrolled ? 'scrolled' : ''}`} aria-label="Main">
          <a href="#home" className="nav-logo">
            GUNASURYA S<span>.</span>
          </a>
          <ul className="nav-links">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'active' : ''}>
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="nav-link-text">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="nav-cta">
            Let&apos;s Talk
          </a>
          <button
            ref={themeBtnRef}
            type="button"
            className={`theme-btn ${themeOpen ? 'open' : ''}`}
            onClick={() => {
              setOpen(false)
              setThemeOpen((v) => !v)
            }}
            aria-label="Appearance settings"
            aria-haspopup="dialog"
            aria-expanded={themeOpen}
            title="Appearance settings"
          >
            <IconPalette />
          </button>
          <button
            className={`nav-toggle ${open ? 'open' : ''}`}
            onClick={() => {
              setThemeOpen(false)
              setOpen((v) => !v)
            }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {themeOpen && (
          <>
            <motion.div
              className="theme-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setThemeOpen(false)}
            />
            <motion.div
              className="theme-panel glass"
              role="dialog"
              aria-label="Appearance settings"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="theme-panel-head">
                <div>
                  <span className="theme-panel-title">Appearance</span>
                  <span className="theme-panel-sub">Pick a palette that suits your eye</span>
                </div>
                <button type="button" className="theme-close" onClick={() => setThemeOpen(false)} aria-label="Close appearance settings">
                  ×
                </button>
              </div>
              <div className="theme-list" role="radiogroup" aria-label="Choose a palette">
                {THEMES.map((t) => {
                  const isActive = theme === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`theme-option ${isActive ? 'active' : ''}`}
                      onClick={() => chooseTheme(t.id)}
                    >
                      <span className="theme-swatch" style={{ background: t.swatch }} aria-hidden="true" />
                      <span className="theme-info">
                        <span className="theme-name">{t.name}</span>
                        <span className="theme-note">{t.note}</span>
                      </span>
                      <span className="theme-check" aria-hidden="true">
                        {isActive && <IconCheck />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile glass"
            variants={listV}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          >
            {navLinks.map((l) => (
              <motion.a
                key={l.id}
                variants={itemV}
                href={`#${l.id}`}
                className={active === l.id ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              variants={itemV}
              href="#contact"
              className="btn btn-primary nav-mobile-cta"
              onClick={() => setOpen(false)}
            >
              Let&apos;s Talk
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
