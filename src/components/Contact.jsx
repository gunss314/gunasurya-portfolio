import Reveal, { SectionHeading } from './Reveal'
import { profile } from '../data/resume'
import { IconLinkedIn, IconGitHub, IconMail, IconPhone, IconPin, IconArrow } from './icons'

const cards = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: IconMail,
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phoneRaw}`,
    Icon: IconPhone,
  },
  {
    label: 'Location',
    value: profile.address,
    href: null,
    Icon: IconPin,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/g-gunss-',
    href: profile.linkedin,
    Icon: IconLinkedIn,
  },
  {
    label: 'GitHub',
    value: 'github.com/gunss314/gunss',
    href: profile.github,
    Icon: IconGitHub,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's make your brand"
          highlight="impossible to miss."
          sub="I am open to digital marketing, SEO, and content roles, as well as thoughtful collaborations. Tell me what you are working on, and I will get back to you."
        />

        <div className="contact-grid">
          <div className="contact-cards">
            {cards.map((c, i) => {
              const Inner = (
                <>
                  <span className="contact-icon">
                    <c.Icon />
                  </span>
                  <span className="contact-meta">
                    <span className="contact-label">{c.label}</span>
                    <span className="contact-value">{c.value}</span>
                  </span>
                </>
              )
              return (
                <Reveal key={c.label} delay={i * 0.05}>
                  {c.href ? (
                    <a
                      className="contact-card glass"
                      href={c.href}
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div className="contact-card glass">{Inner}</div>
                  )}
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.15}>
            <div className="contact-cta glass">
              <span className="cta-glow" aria-hidden="true" />
              <p className="card-kicker">Start a Conversation</p>
              <h3>
                Have a role, a project, or an idea in mind? <span className="grad-text">Let&apos;s talk.</span>
              </h3>
              <p className="cta-text">
                Based in {profile.location}. Available for digital marketing, SEO, and content opportunities.
              </p>
              <div className="cta-actions">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  Email Me <IconArrow />
                </a>
                <a href={`tel:${profile.phoneRaw}`} className="btn btn-ghost">
                  Call Me
                </a>
              </div>
              <div className="cta-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                  <IconLinkedIn />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                  <IconGitHub />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
