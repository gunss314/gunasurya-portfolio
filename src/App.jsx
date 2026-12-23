import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Education from './components/Education'
import Projects from './components/Projects'
import CreativeWorks from './components/CreativeWorks'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import BackgroundSlider from './components/BackgroundSlider'
import { gsap } from './lib/gsap'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const reduce = useReducedMotion()

  useSmoothScroll()

  /* Very slow drift on the soft background lights across the page */
  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bg-parallax',
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
        }
      )
    })
    return () => ctx.revert()
  }, [reduce])

  return (
    <>
      <Preloader />

      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <div className="bg-fx" aria-hidden="true">
        <div className="bg-parallax">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
        </div>
      </div>

      <BackgroundSlider />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Education />
        <Projects />
        <CreativeWorks />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
