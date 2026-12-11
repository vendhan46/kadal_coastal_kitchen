import { ArrowUp, Instagram } from 'lucide-react'
import Logo from './ui/Logo.jsx'
import { brand, contact, navLinks } from '../data/site.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer on-sea">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="sand" />
            <p>{brand.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer__links">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="footer__contact">
            <li>{contact.address}</li>
            <li>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noreferrer" className="footer__social">
                <Instagram size={16} /> @kadal.kitchen
              </a>
            </li>
          </ul>
        </div>

        <p className="footer__word" aria-hidden="true">
          KADAL
        </p>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} KADAL Coastal Kitchen · Design sample. A fictional restaurant; names, prices and reviews are placeholders.</p>
          <a href="#top" className="footer__top-link">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
