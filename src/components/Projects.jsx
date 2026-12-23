import Reveal, { SectionHeading } from './Reveal'
import TiltCard from './TiltCard'
import { projects } from '../data/resume'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work, built to"
          highlight="earn attention."
          sub="Self-driven projects where I applied SEO and social media strategy end to end — from research and planning to execution."
        />

        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <TiltCard as="article" className="project-card glass" max={4}>
                <span className="project-index">0{i + 1}</span>
                <span className="project-tag">{p.tag}</span>
                <h3 className="project-title">{p.title}</h3>
                <ul className="project-list">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
