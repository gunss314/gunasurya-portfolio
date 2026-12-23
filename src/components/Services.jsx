import Reveal, { SectionHeading } from './Reveal'
import { services } from '../data/resume'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Digital marketing that makes your"
          highlight="brand stand out."
          sub="Focused services grounded in hands-on practice, designed to make your brand easier to find, follow, and remember."
        />

        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="service-card glass">
                <div className="service-top">
                  <span className="service-icon" aria-hidden="true">
                    {s.icon}
                  </span>
                  <span className="service-num">0{i + 1}</span>
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-text">{s.text}</p>
                <ul className="service-tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
