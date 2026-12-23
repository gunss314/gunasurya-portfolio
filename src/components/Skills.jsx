import { motion } from 'framer-motion'
import Reveal, { SectionHeading } from './Reveal'
import { skills, tools } from '../data/resume'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="A toolkit built for"
          highlight="visible growth."
          sub="The capabilities I bring to every project — from research and strategy to content and optimization."
        />

        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={(i % 2) * 0.06}>
              <div className="skill-card glass">
                <div className="skill-top">
                  <div className="skill-name-wrap">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                  <span className="skill-pct">{s.level}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="tools-row">
            <span className="tools-label">Platforms &amp; tools I use</span>
            <div className="tools-chips">
              {tools.map((t) => (
                <span key={t} className="chip">
                  <span className="chip-dot" /> {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
