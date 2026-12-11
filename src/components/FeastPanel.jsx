import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Minus, Plus, Share2, Trash2, Users, UtensilsCrossed } from 'lucide-react'
import { COURSES } from '../data/menu.js'
import { formatINR } from '../lib/format.js'
import './FeastPanel.css'

const EASE = [0.22, 1, 0.36, 1]

/* The first gap in the meal, phrased the way a server would say it. */
function advice({ count, byCourse, targets, party }) {
  if (!count) return null
  const short = (course) => Math.max(0, targets[course] - (byCourse[course] ?? 0))
  if (short('main')) return `For ${party}, add ${short('main')} more main${short('main') > 1 ? 's' : ''}.`
  if (short('base')) return `You’ll want ${short('base')} more rice or bread to mop up the curries.`
  if (short('starter')) return `Something to start? ${short('starter')} small plate${short('starter') > 1 ? 's' : ''} would do it.`
  if (short('sweet')) return 'Save room — a payasam or two to finish?'
  return 'That’s a well-balanced feast. Nicely done.'
}

export default function FeastPanel({ feast, onReserve }) {
  const { items, party, setParty, setQty, clear, count, subtotal, gst, total, perHead, byCourse, targets } = feast
  const tip = advice(feast)

  const shareText = [
    `Our KADAL feast for ${party}:`,
    ...items.map((i) => `• ${i.qty} × ${i.name}`),
    `About ${formatINR(perHead)} a head incl. GST`,
  ].join('\n')

  return (
    <aside id="feast" className="feast" aria-labelledby="feast-title">
      <div className="feast__head">
        <h3 id="feast-title" className="feast__title">
          Your feast
          {count > 0 && <span className="feast__badge">{count}</span>}
        </h3>
        <div className="feast__party" role="group" aria-label="Number of guests">
          <Users size={16} aria-hidden="true" />
          <button type="button" onClick={() => setParty(Math.max(1, party - 1))} aria-label="One guest fewer" disabled={party <= 1}>
            <Minus size={14} />
          </button>
          <output aria-live="polite">
            {party} <span className="sr-only">guests</span>
          </output>
          <button type="button" onClick={() => setParty(Math.min(20, party + 1))} aria-label="One more guest" disabled={party >= 20}>
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Course balance: how much of each course you have against what the group needs */}
      <ul className="feast__balance" aria-label="Course balance">
        {Object.entries(COURSES).map(([course, label]) => {
          const have = byCourse[course] ?? 0
          const pct = Math.min(1, have / targets[course])
          return (
            <li key={course}>
              <span className="feast__balance-label">{label}</span>
              <span className="feast__bar" aria-hidden="true">
                <motion.i animate={{ scaleX: pct }} transition={{ duration: 0.5, ease: EASE }} className={pct >= 1 ? 'is-full' : ''} />
              </span>
              <span className="feast__balance-count">
                {have}/{targets[course]}
              </span>
            </li>
          )
        })}
      </ul>

      {count === 0 ? (
        <div className="feast__empty">
          <UtensilsCrossed size={26} aria-hidden="true" />
          <p>
            Tap <b>Add</b> on any dish, or pick a fish from today’s catch. We’ll balance the table for {party}.
          </p>
        </div>
      ) : (
        <>
          <p className="feast__tip hand" aria-live="polite">
            {tip}
          </p>
          <ul className="feast__items">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.key}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <div className="feast__item">
                    <span className={`diet ${item.veg ? 'diet--veg' : 'diet--sea'}`} aria-hidden="true" />
                    <span className="feast__item-name">
                      {item.name}
                      {item.detail && <small>{item.detail}</small>}
                    </span>
                    <span className="feast__qty" role="group" aria-label={`${item.name} quantity`}>
                      <button type="button" onClick={() => setQty(item.key, item.qty - 1)} aria-label={`Remove one ${item.name}`}>
                        <Minus size={13} />
                      </button>
                      <output>{item.qty}</output>
                      <button type="button" onClick={() => setQty(item.key, item.qty + 1)} aria-label={`Add another ${item.name}`}>
                        <Plus size={13} />
                      </button>
                    </span>
                    <span className="feast__item-price">{formatINR(item.price * item.qty)}</span>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <dl className="feast__totals">
            <div>
              <dt>Subtotal</dt>
              <dd>{formatINR(subtotal)}</dd>
            </div>
            <div>
              <dt>GST 5%</dt>
              <dd>{formatINR(gst)}</dd>
            </div>
            <div className="feast__total">
              <dt>Total</dt>
              <dd>{formatINR(total)}</dd>
            </div>
            <div className="feast__perhead">
              <dt>Per guest</dt>
              <dd>≈ {formatINR(perHead)}</dd>
            </div>
          </dl>
        </>
      )}

      <div className="feast__actions">
        <button
          type="button"
          className="btn btn--chilli btn--block"
          onClick={() => onReserve({ party: Math.min(party, 12), withFeast: count > 0 })}
        >
          <CalendarCheck size={18} />
          {count > 0 ? 'Reserve with this pre-order' : `Reserve for ${party}`}
        </button>
        {count > 0 && (
          <div className="feast__minor">
            <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer">
              <Share2 size={15} /> Share with the group
            </a>
            <button type="button" onClick={clear}>
              <Trash2 size={15} /> Clear
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
