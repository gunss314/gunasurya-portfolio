import Reveal, { SectionHeading } from './Reveal'
import { profile, stats, strengths, personal } from '../data/resume'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="A technical mind with a"
          highlight="marketer's eye."
        />

        <div className="about-grid">
          <div className="about-text">
            <Reveal delay={0.05}>
              <p className="about-lead">{profile.summary}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-note">
                Based in Tirupur, I work where technology meets creativity. Whether I am refining a page
                for search or planning a month of social content, I care about clarity, consistency, and
                work that earns attention.
              </p>
            </Reveal>

            <div className="personal-grid">
              {personal.map((p, i) => (
                <Reveal key={p.label} delay={0.1 + i * 0.05}>
                  <div className="personal-item glass">
                    <span className="personal-label">{p.label}</span>
                    <span className="personal-value">{p.value}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15} className="about-side">
            <div className="glass strengths-card">
              <p className="card-kicker">What I Bring</p>
              <ul className="strengths-list">
                {strengths.map((s, i) => (
                  <li key={s.title}>
                    <span className="strength-num">0{i + 1}</span>
                    <div>
                      <h4>{s.title}</h4>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="stats-row">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="stat glass">
                <span className="stat-num grad-text">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
