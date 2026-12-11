import { marquee } from '../data/site.js'
import './Marquee.css'

/* Coastal towns scrolling past, like a bus route board. Decorative, so hidden from screen readers. */
export default function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee on-sea" aria-hidden="true">
      <div className="marquee__track">
        {row.map((town, i) => (
          <span key={i} className="marquee__item">
            {town}
            <svg viewBox="0 0 22 8" width="26" height="10">
              <path d="M1 5c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
