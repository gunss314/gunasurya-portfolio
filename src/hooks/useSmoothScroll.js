import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { prefersReducedMotion } from '../lib/motion'

let lenisInstance = null

/* Scroll to one section by its exact ID. Uses Lenis when it is active and native scrolling otherwise. */
function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: 0, duration: 1.05 })
  } else {
    /* Only reached with reduced motion, where the CSS scroll-behavior is auto. */
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY })
  }
}

/* Smooth wheel scrolling, synced with GSAP ScrollTrigger, plus one handler for in-page links. */
export function useSmoothScroll() {
  useEffect(() => {
    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
      const id = link.getAttribute('href').slice(1)
      if (!id || !document.getElementById(id)) return
      /* Stop the browser hash jump so only one scroll runs. */
      event.preventDefault()
      scrollToId(id)
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', `#${id}`)
      }
    }
    document.addEventListener('click', onClick)

    if (prefersReducedMotion()) {
      return () => document.removeEventListener('click', onClick)
    }

    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    })
    lenisInstance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 1900)

    return () => {
      document.removeEventListener('click', onClick)
      clearTimeout(t)
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(raf)
      if (lenisInstance === lenis) lenisInstance = null
      lenis.destroy()
    }
  }, [])
}
