import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, Check, Loader2, MessageCircle, Minus, Plus, X } from 'lucide-react'
import useDialog from '../lib/useDialog.js'
import { SERVICES, slotsFor, upcomingDays } from '../lib/hours.js'
import { downloadIcs } from '../lib/calendar.js'
import { bookingCode, formatINR, hourLabel, isEmail, isIndianMobile, whatsappLink } from '../lib/format.js'
import { contact, seating } from '../data/site.js'
import './ReservationDrawer.css'

const EASE = [0.22, 1, 0.36, 1]
const OCCASIONS = ['Just dinner', 'Birthday', 'Anniversary', 'Work meal', 'Family get-together']

function Form({ prefill, feast, onClose }) {
  const doneRef = useRef(null)
  const days = useMemo(() => upcomingDays(14), [])
  const firstOpen = days.find((d) => !d.closed && slotsFor(d.date, 'dinner', 2).some((s) => s.available)) ?? days.find((d) => !d.closed)

  const [party, setParty] = useState(prefill.party ?? 2)
  const [dayKey, setDayKey] = useState(firstOpen.key)
  const [service, setService] = useState('dinner')
  const [hour, setHour] = useState(null)
  const [seat, setSeat] = useState('room')
  const [form, setForm] = useState({ name: '', phone: '', email: '', occasion: OCCASIONS[0], notes: prefill.note ? `Booking for: ${prefill.note}` : '' })
  const [includeFeast, setIncludeFeast] = useState(Boolean(prefill.withFeast))
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done
  const [code, setCode] = useState('')

  /* Move focus to the confirmation so screen readers announce it. */
  useEffect(() => {
    if (state === 'done') doneRef.current?.focus()
  }, [state])

  const day = days.find((d) => d.key === dayKey)
  const slots = useMemo(() => slotsFor(day.date, service, party), [day, service, party])
  const seatInfo = seating.find((s) => s.id === seat)
  const hasFeast = feast.count > 0

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const changeParty = (n) => {
    const next = Math.min(12, Math.max(1, n))
    setParty(next)
    const s = seating.find((x) => x.id === seat)
    if (next > s.max) setSeat('room')
  }

  /* Changing day or service can make the chosen time disappear. */
  const pickDay = (key) => {
    setDayKey(key)
    setHour(null)
  }
  const pickService = (s) => {
    setService(s)
    setHour(null)
  }

  const validate = () => {
    const next = {}
    if (hour === null) next.hour = 'Pick a time for your table.'
    if (form.name.trim().length < 2) next.name = 'Tell us who the table is for.'
    if (!isIndianMobile(form.phone)) next.phone = 'Enter a 10-digit Indian mobile number.'
    if (form.email && !isEmail(form.email)) next.email = 'That email doesn’t look right.'
    return next
  }

  const submit = (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`res-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setState('sending')
    /* Front-end simulation: replace with a call to the restaurant's reservation system. */
    window.setTimeout(() => {
      setCode(bookingCode())
      setState('done')
    }, 900)
  }

  const start = new Date(day.date)
  if (hour !== null) start.setHours(Math.floor(hour), Math.round((hour % 1) * 60), 0, 0)
  const whenLabel = `${day.date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}${hour !== null ? `, ${hourLabel(hour)}` : ''}`

  if (state === 'done') {
    return (
      <motion.div className="res__done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
        <span className="res__check" aria-hidden="true">
          <Check size={30} strokeWidth={3} />
        </span>
        <h2 className="h3" ref={doneRef} tabIndex={-1}>
          Table’s yours, {form.name.trim().split(' ')[0]}.
        </h2>
        <p className="res__done-text">We’ll send a confirmation to {form.phone} on WhatsApp. If plans change, just reply to it.</p>

        <div className="ticket">
          <div className="ticket__row">
            <span>Booking</span>
            <b>{code}</b>
          </div>
          <div className="ticket__row">
            <span>When</span>
            <b>{whenLabel}</b>
          </div>
          <div className="ticket__row">
            <span>Guests</span>
            <b>
              {party} · {seatInfo.label}
            </b>
          </div>
          {includeFeast && hasFeast && (
            <div className="ticket__row">
              <span>Pre-order</span>
              <b>
                {feast.count} dishes · {formatINR(feast.total)}
              </b>
            </div>
          )}
        </div>

        <div className="res__done-actions">
          <button
            type="button"
            className="btn btn--sea"
            onClick={() =>
              downloadIcs({
                title: `Table at KADAL for ${party}`,
                start,
                minutes: 120,
                location: contact.address,
                description: `Booking ${code}. ${seatInfo.label}. Call ${contact.phone} to change.`,
              })
            }
          >
            <CalendarPlus size={18} /> Add to calendar
          </button>
          <a
            className="btn btn--outline"
            href={whatsappLink(contact.whatsapp, `Hi KADAL, about booking ${code}: `)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Message us
          </a>
        </div>
        <button type="button" className="res__link" onClick={onClose}>
          Back to the menu
        </button>
        <p className="res__demo">Demo only — no booking was actually made.</p>
      </motion.div>
    )
  }

  return (
    <form className="res__form" onSubmit={submit} noValidate>
      {/* Party size */}
      <fieldset className="res__block">
        <legend className="res__label">How many guests?</legend>
        <div className="res__party">
          <button type="button" onClick={() => changeParty(party - 1)} aria-label="One guest fewer" disabled={party <= 1}>
            <Minus size={18} />
          </button>
          <output aria-live="polite">
            {party} <span>{party === 1 ? 'guest' : 'guests'}</span>
          </output>
          <button type="button" onClick={() => changeParty(party + 1)} aria-label="One more guest" disabled={party >= 12}>
            <Plus size={18} />
          </button>
        </div>
        {party >= 12 && <p className="res__hint">More than 12? Ask about the long table on the verandah: {contact.phone}</p>}
      </fieldset>

      {/* Date */}
      <fieldset className="res__block">
        <legend className="res__label">Which day?</legend>
        <div className="res__days" role="radiogroup" aria-label="Date">
          {days.map((d) => (
            <button
              key={d.key}
              type="button"
              role="radio"
              aria-checked={dayKey === d.key}
              disabled={d.closed}
              className="res__day"
              onClick={() => pickDay(d.key)}
            >
              <span>{d.offset === 0 ? 'Today' : d.offset === 1 ? 'Tmrw' : d.date.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
              <b>{d.date.getDate()}</b>
              <small>{d.closed ? 'Closed' : d.date.toLocaleDateString('en-IN', { month: 'short' })}</small>
            </button>
          ))}
        </div>
      </fieldset>

      {/* Service + time */}
      <fieldset className="res__block">
        <legend className="res__label">What time?</legend>
        <div className="res__services" role="radiogroup" aria-label="Service">
          {Object.entries(SERVICES).map(([key, label]) => (
            <button key={key} type="button" role="radio" aria-checked={service === key} className="chip" onClick={() => pickService(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="res__slots" role="radiogroup" aria-label={`${SERVICES[service]} times`} id="res-hour" tabIndex={-1}>
          {slots.map((s) => (
            <button
              key={s.hour}
              type="button"
              role="radio"
              aria-checked={hour === s.hour}
              disabled={!s.available}
              className={`res__slot ${!s.available ? 'is-full' : ''}`}
              onClick={() => {
                setHour(s.hour)
                setErrors((er) => ({ ...er, hour: undefined }))
              }}
            >
              {hourLabel(s.hour)}
              {s.available && s.tables <= 2 && <small>{s.tables === 1 ? 'last table' : '2 left'}</small>}
              {!s.available && <small>{s.past ? 'passed' : 'full'}</small>}
            </button>
          ))}
        </div>
        {slots.every((s) => !s.available) && <p className="res__hint">{SERVICES[service]} is fully booked that day. Try another day or service — or walk in, we keep half the room free.</p>}
        {errors.hour && <p className="field__error">{errors.hour}</p>}
      </fieldset>

      {/* Seating */}
      <fieldset className="res__block">
        <legend className="res__label">Where would you like to sit?</legend>
        <div className="res__seats">
          {seating.map((s) => {
            const tooMany = party > s.max
            return (
              <label key={s.id} className={`res__seat ${tooMany ? 'is-disabled' : ''}`}>
                <input type="radio" name="seat" value={s.id} checked={seat === s.id} disabled={tooMany} onChange={() => setSeat(s.id)} />
                <b>{s.label}</b>
                <span>{tooMany ? `Up to ${s.max} guests` : s.note}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Details */}
      <fieldset className="res__block res__details">
        <legend className="res__label">Your details</legend>
        <div className="field" data-invalid={Boolean(errors.name)}>
          <label htmlFor="res-name">Name</label>
          <input id="res-name" value={form.name} onChange={update('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'res-name-err' : undefined} />
          {errors.name && (
            <p className="field__error" id="res-name-err">
              {errors.name}
            </p>
          )}
        </div>
        <div className="field" data-invalid={Boolean(errors.phone)}>
          <label htmlFor="res-phone">Mobile (for WhatsApp confirmation)</label>
          <input id="res-phone" type="tel" inputMode="tel" placeholder="98450 12345" value={form.phone} onChange={update('phone')} autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'res-phone-err' : undefined} />
          {errors.phone && (
            <p className="field__error" id="res-phone-err">
              {errors.phone}
            </p>
          )}
        </div>
        <div className="field" data-invalid={Boolean(errors.email)}>
          <label htmlFor="res-email">Email (optional)</label>
          <input id="res-email" type="email" value={form.email} onChange={update('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'res-email-err' : undefined} />
          {errors.email && (
            <p className="field__error" id="res-email-err">
              {errors.email}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="res-occasion">Occasion</label>
          <select id="res-occasion" value={form.occasion} onChange={update('occasion')}>
            {OCCASIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field res__notes">
          <label htmlFor="res-notes">Allergies or requests</label>
          <textarea id="res-notes" value={form.notes} onChange={update('notes')} placeholder="No shellfish for one guest, a high chair…" />
        </div>
      </fieldset>

      {hasFeast && (
        <label className="res__feast">
          <input type="checkbox" checked={includeFeast} onChange={(e) => setIncludeFeast(e.target.checked)} />
          <span>
            <b>Send my feast as a pre-order</b>
            {feast.count} dishes · {formatINR(feast.total)} incl. GST. Pay at the table; change it any time before you arrive.
          </span>
        </label>
      )}

      <div className="res__submit">
        <p className="res__summary" aria-live="polite">
          {party} {party === 1 ? 'guest' : 'guests'} · {whenLabel}
        </p>
        <button type="submit" className="btn btn--chilli btn--block" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <>
              <Loader2 size={18} className="spin" /> Holding your table…
            </>
          ) : (
            'Confirm reservation'
          )}
        </button>
      </div>
    </form>
  )
}

export default function ReservationDrawer({ prefill, feast, onClose }) {
  const open = prefill !== null
  const { panelRef, initialFocusRef } = useDialog(open, onClose)

  return (
    <AnimatePresence>
      {open && (
        <div className="res" key="res">
          <motion.div className="res__scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          <motion.div
            ref={panelRef}
            className="res__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="res-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <header className="res__head">
              <div>
                <p className="eyebrow">Reserve</p>
                <h2 id="res-title" className="res__title">
                  Book a table
                </h2>
              </div>
              <button ref={initialFocusRef} type="button" className="res__close" onClick={onClose} aria-label="Close reservation">
                <X size={22} />
              </button>
            </header>
            <div className="res__scroll">
              <Form prefill={prefill} feast={feast} onClose={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
