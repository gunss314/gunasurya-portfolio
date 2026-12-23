import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'

const SLIDES = [
  '/bg/marketing-workspace.webp',
  '/bg/seo-analytics.webp',
  '/bg/social-media.webp',
  '/bg/ads-campaign.webp',
  '/bg/content-strategy.webp',
  '/bg/web-analytics.webp',
  '/bg/marketing-team.webp',
  '/bg/editing-workstation.webp',
  '/bg/editing-timeline.webp',
  '/bg/color-grading.webp',
  '/bg/cinema-camera.webp',
  '/bg/cinematic-timeline.webp',
  '/bg/motion-graphics.webp',
  '/bg/creators-filming.webp',
]

export default function BackgroundSlider() {
  const ref = useRef(null)

  /* Subtle vertical parallax of the photo strip as the page scrolls. */
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.site-bg-parallax',
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div className="site-bg" ref={ref} aria-hidden="true">
      <div className="site-bg-parallax">
        <div className="site-bg-track">
          {[0, 1].map((copy) => (
            <div className="site-bg-set" key={copy}>
              {SLIDES.map((src, i) => (
                <div className="site-bg-slide" key={src}>
                  <img
                    src={src}
                    alt=""
                    draggable="false"
                    decoding="async"
                    loading={copy === 0 ? 'eager' : 'lazy'}
                    fetchpriority={copy === 0 && i < 3 ? 'high' : 'low'}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="site-bg-veil" />
    </div>
  )
}
