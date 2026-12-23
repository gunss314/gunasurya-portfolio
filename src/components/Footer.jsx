import { profile, navLinks } from '../data/resume'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="nav-logo">
          GUNASURYA S<span>.</span>
        </a>
        <ul className="footer-links">
          {navLinks.slice(1).map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>
        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.name}. Digital Marketer &amp; SEO Specialist. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
