import { useEffect, useRef } from 'react'
import Reveal, { SectionHeading } from './Reveal'
import { education } from '../data/resume'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'

export default function Education() {
  const ref = useRef(null)

  /* The timeline line draws itself as the section scrolls into view */
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 78%', end: 'bottom 72%', scrub: 0.5 },
        }
      )
      gsap.utils.toArray('.tl-item').forEach((item) => {
        gsap.fromTo(
          item.querySelector('.tl-dot'),
          { scale: 0.4, boxShadow: '0 0 0 0 rgba(99,102,241,0)' },
          {
            scale: 1,
            boxShadow: '0 0 0 5px rgba(99,102,241,0.16), 0 0 22px rgba(99,102,241,0.9)',
            duration: 0.6,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: item, start: 'top 80%', once: true },
          }
        )
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title="A technical foundation for"
          highlight="creative work."
          sub="The academic milestones that shaped how I think, learn, and solve problems."
        />

        <div className="timeline">
          <span className="timeline-line" aria-hidden="true" />
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div className="tl-item glass">
                <span className="tl-dot" aria-hidden="true" />
                <span className="tl-year">{e.year}</span>
                <h3 className="tl-degree">{e.degree}</h3>
                <p className="tl-inst">{e.institution}</p>
                <span className="tl-score">{e.score}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
