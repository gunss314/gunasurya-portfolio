import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { prefersReducedMotion } from '../lib/motion'

/* Minimal intro curtain that lifts away on first load. */
export default function Preloader() {
  const reduce = prefersReducedMotion()
  const [show, setShow] = useState(() => !reduce)
  const [lifted, setLifted] = useState(false)

  useEffect(() => {
    if (reduce) return
    document.documentElement.classList.add('is-loading')

    const lift = setTimeout(() => setLifted(true), 800)
    const done = setTimeout(() => setShow(false), 1550)
    /* Always unlock scrolling, even if the exit animation cannot finish */
    const unlock = setTimeout(() => document.documentElement.classList.remove('is-loading'), 1550)

    return () => {
      clearTimeout(lift)
      clearTimeout(done)
      clearTimeout(unlock)
    }
  }, [reduce])

  if (!show) return null

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      animate={lifted ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="preloader-inner">
        <motion.span
          className="preloader-name"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          GUNASURYA S<span>.</span>
        </motion.span>
        <motion.span
          className="preloader-bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.05, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </motion.div>
  )
}
