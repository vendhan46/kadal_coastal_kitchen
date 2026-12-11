import { ArrowRight, CalendarDays } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { events, seating } from '../data/site.js'
import { formatINR } from '../lib/format.js'
import './Events.css'

export default function Events({ onReserve }) {
  return (
    <section id="events" className="section events on-paper" aria-labelledby="events-title">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Tables & events
          </Reveal>
          <Reveal as="h2" id="events-title" className="h2" delay={0.05}>
            Long lunches, <em>longer tables.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Three ways to sit — the busy dining room, the verandah under the tamarind tree, or four stools at the chef’s
            counter — and a few dates worth planning around.
          </Reveal>
        </div>

        <ul className="seats">
          {seating.map((s, i) => (
            <Reveal as="li" key={s.id} className="seats__item" delay={i * 0.06} y={16}>
              <span className="seats__num">0{i + 1}</span>
              <h3 className="seats__name">{s.label}</h3>
              <p>{s.note}</p>
            </Reveal>
          ))}
        </ul>

        <ul className="events__grid">
          {events.map((ev, i) => (
            <Reveal as="li" key={ev.id} className="event" delay={i * 0.08}>
              <SmartImage id={ev.photo} alt="" sizes="(max-width: 860px) 90vw, 30vw" className="event__photo" />
              <div className="event__body">
                <p className="event__when">
                  <CalendarDays size={15} aria-hidden="true" /> {ev.when}
                </p>
                <h3 className="h3">{ev.title}</h3>
                <p className="event__text">{ev.body}</p>
                <div className="event__foot">
                  <p className="event__price">
                    {formatINR(ev.price)} <small>{ev.unit}</small>
                  </p>
                  <button
                    type="button"
                    className="event__cta"
                    onClick={() => onReserve({ note: ev.title, party: ev.id === 'private' ? 10 : ev.id === 'sadya' ? 4 : 2 })}
                    aria-label={`Reserve for ${ev.title}`}
                  >
                    Reserve <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
