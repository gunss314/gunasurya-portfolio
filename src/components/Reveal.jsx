import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function Reveal({ children, delay = 0, y = 28, blur = false, className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, ...(blur ? { filter: 'blur(8px)' } : null) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : null) }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* Section heading with a word-by-word reveal driven by GSAP ScrollTrigger. */
export function SectionHeading({ eyebrow, title, highlight, sub, className = '' }) {
  const ref = useRef(null)
  const words = title.split(' ')

  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.set('.section-title .word', { yPercent: 115, opacity: 0 })
      gsap.to('.section-title .word', {
        yPercent: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.055,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.section-title', start: 'top 86%', once: true },
      })
      gsap.fromTo(
        '.section-heading .section-eyebrow',
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.section-title', start: 'top 90%', once: true },
        }
      )
      gsap.fromTo(
        '.section-heading .eyebrow-line',
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.9,
          delay: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.section-title', start: 'top 90%', once: true },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div className={`section-heading ${className}`.trim()} ref={ref}>
      <p className="section-eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        <span className="eyebrow-text">{eyebrow}</span>
      </p>
      <h2 className="section-title">
        {words.map((w, i) => (
          <span className="word-mask" key={`${w}-${i}`}>
            <span className="word">{w}</span>
          </span>
        ))}
        {highlight && (
          <span className="word-mask">
            <span className="word grad-text">{highlight}</span>
          </span>
        )}
      </h2>
      {sub && (
        <Reveal delay={0.15} y={18}>
          <p className="section-sub">{sub}</p>
        </Reveal>
      )}
    </div>
  )
}
