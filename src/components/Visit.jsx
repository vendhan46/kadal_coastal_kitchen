import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import Wave from './ui/Wave.jsx'
import { contact, DAY_NAMES, hours, photos } from '../data/site.js'
import { serviceStatus } from '../lib/hours.js'
import { hourLabel, whatsappLink } from '../lib/format.js'
import './Visit.css'

/* Monday first, the way the week is printed on the door. */
const WEEK = [1, 2, 3, 4, 5, 6, 0]

export default function Visit({ onReserve }) {
  const status = serviceStatus()
  const today = new Date().getDay()

  return (
    <section id="visit" className="visit on-sea" aria-labelledby="visit-title">
      <Wave fill="var(--sea)" flip className="visit__wave" />
      <div className="section container visit__grid">
        <div className="visit__copy">
          <Reveal as="p" className="eyebrow">
            Visit
          </Reveal>
          <Reveal as="h2" id="visit-title" className="h2" delay={0.05}>
            Come by. <em>Bring people.</em>
          </Reveal>

          <Reveal className={`visit__status ${status.open ? 'is-open' : ''}`} delay={0.1}>
            <i aria-hidden="true" />
            <div>
              <b>{status.label}</b>
              <span>{status.detail}</span>
            </div>
          </Reveal>

          <Reveal as="ul" className="visit__contact" delay={0.15}>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <a href={contact.mapsHref} target="_blank" rel="noreferrer">
                {contact.address}
              </a>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </Reveal>

          <Reveal className="visit__actions" delay={0.2}>
            <button type="button" className="btn btn--turmeric" onClick={() => onReserve()}>
              Reserve a table
            </button>
            <a href={whatsappLink(contact.whatsapp, 'Hi KADAL, I would like to ask about a table.')} className="btn btn--outline" target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={contact.mapsHref} className="btn btn--outline" target="_blank" rel="noreferrer">
              Directions <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>

        <Reveal className="hours-card" delay={0.1}>
          <SmartImage id={photos.room} alt="The KADAL dining room with wooden tables and hanging lamps" sizes="(max-width: 960px) 90vw, 40vw" className="hours-card__photo" />
          <div className="hours-card__body">
            <h3 className="hours-card__title">
              <Clock size={18} aria-hidden="true" /> Opening hours
            </h3>
            <table className="hours">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Lunch</th>
                  <th scope="col">Dinner</th>
                </tr>
              </thead>
              <tbody>
                {WEEK.map((d) => {
                  const h = hours[d]
                  return (
                    <tr key={d} className={d === today ? 'is-today' : ''} aria-current={d === today ? 'date' : undefined}>
                      <th scope="row">
                        {DAY_NAMES[d]}
                        {d === today && <span className="hours__today">today</span>}
                      </th>
                      {h ? (
                        <>
                          <td>
                            {hourLabel(h.lunch[0])} – {hourLabel(h.lunch[1])}
                          </td>
                          <td>
                            {hourLabel(h.dinner[0])} – {hourLabel(h.dinner[1])}
                          </td>
                        </>
                      ) : (
                        <td colSpan={2} className="hours__closed">
                          Closed — the kitchen goes fishing
                        </td>
                      )}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
