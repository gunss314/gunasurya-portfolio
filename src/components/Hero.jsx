import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/resume'
import { IconLinkedIn, IconGitHub, IconMail, IconArrow, IconDownload } from './icons'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import { useTheme } from '../theme/ThemeContext'
import MarketingStage from './MarketingStage'

function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function colorAt(t, stops) {
  const scaled = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1)
  const i = Math.floor(scaled)
  const f = scaled - i
  const a = hexToRgb(stops[i])
  const b = hexToRgb(stops[i + 1])
  const mix = a.map((v, k) => Math.round(v + (b[k] - v) * f))
  return `rgb(${mix[0]}, ${mix[1]}, ${mix[2]})`
}

const LETTERS = profile.shortName.split('')
const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const sectionRef = useRef(null)
  const { current } = useTheme()
  const stops = current.stops

  /* Gentle scroll-out fade of the hero text. */
  useEffect(() => {
    if (prefersReducedMotion()) return
    const section = sectionRef.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-copy', {
        yPercent: -8,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <MarketingStage />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="badge-dot" /> Digital Marketing · SEO · Content
          </motion.div>

          <h1 className="hero-name" aria-label={profile.shortName}>
            {LETTERS.map((ch, i) => (
              <span className="hero-letter-mask" key={i} aria-hidden="true">
                <motion.span
                  className="hero-letter"
                  style={{ color: colorAt(i / (LETTERS.length - 1), stops) }}
                  initial={{ y: '112%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.2 + i * 0.05, ease }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero-roles"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
          >
            {profile.roles.map((r, i) => (
              <span key={r} className="role">
                {r}
                {i < profile.roles.length - 1 && <span className="role-sep" aria-hidden="true" />}
              </span>
            ))}
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
          >
            <a href="#creative-works" className="btn btn-primary">
              View My Work <IconArrow />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Start a Conversation
            </a>
            <a href="/resume.docx" download="Gunasurya-S-Resume.docx" className="btn btn-download">
              Download Resume <IconDownload />
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25, ease }}
          >
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <IconLinkedIn />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <IconGitHub />
            </a>
            <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
              <IconMail />
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
