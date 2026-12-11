import { Phone, UtensilsCrossed } from 'lucide-react'
import { contact } from '../data/site.js'
import './MobileBar.css'

/* Sticky Call / Feast / Reserve bar on phones. */
export default function MobileBar({ feastCount, onReserve }) {
  return (
    <div className="mbar" role="region" aria-label="Quick actions">
      <a href={contact.phoneHref} className="mbar__btn">
        <Phone size={18} /> Call
      </a>
      <a href="#feast" className="mbar__btn">
        <UtensilsCrossed size={18} /> Feast
        {feastCount > 0 && <span className="mbar__count">{feastCount}</span>}
      </a>
      <button type="button" className="mbar__btn mbar__btn--main" onClick={() => onReserve()}>
        Reserve
      </button>
    </div>
  )
}
