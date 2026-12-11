import { forwardRef, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Minus, Plus, SearchX } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import Spice from './ui/Spice.jsx'
import Wave from './ui/Wave.jsx'
import FeastPanel from './FeastPanel.jsx'
import { categories, dishes } from '../data/menu.js'
import { formatINR } from '../lib/format.js'
import './Menu.css'

const EASE = [0.22, 1, 0.36, 1]
const SPICE_OPTIONS = [
  { value: 3, label: 'Any heat' },
  { value: 2, label: 'Up to 2' },
  { value: 1, label: 'Mild' },
  { value: 0, label: 'No chilli' },
]

/* forwardRef so AnimatePresence's popLayout mode can measure the row as it leaves. */
const DishRow = forwardRef(function DishRow({ dish, qty, onAdd, onQty }, ref) {
  return (
    <motion.li
      ref={ref}
      layout
      className="dish"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div className="dish__head">
        <span className={`diet ${dish.veg ? 'diet--veg' : 'diet--sea'}`} role="img" aria-label={dish.veg ? 'Vegetarian' : 'Non-vegetarian'} />
        <h3 className="dish__name">{dish.name}</h3>
        <span className="dish__leader" aria-hidden="true" />
        <span className="dish__price">{formatINR(dish.price)}</span>
      </div>
      <p className="dish__desc">{dish.desc}</p>
      <div className="dish__foot">
        <span className="dish__local">{dish.local}</span>
        <Spice level={dish.spice} />
        {dish.tags?.map((tag) => (
          <span key={tag} className="dish__tag">
            {tag}
          </span>
        ))}
        <div className="dish__action">
          {qty ? (
            <div className="stepper" role="group" aria-label={`${dish.name} quantity`}>
              <button type="button" onClick={() => onQty(qty - 1)} aria-label={`Remove one ${dish.name}`}>
                <Minus size={16} />
              </button>
              <output aria-live="polite">{qty}</output>
              <button type="button" onClick={() => onQty(qty + 1)} aria-label={`Add another ${dish.name}`}>
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button type="button" className="dish__add" onClick={onAdd} aria-label={`Add ${dish.name} to your feast`}>
              <Plus size={16} strokeWidth={2.5} /> Add
            </button>
          )}
        </div>
      </div>
    </motion.li>
  )
})

export default function Menu({ feast, onAdd, onReserve }) {
  const [cat, setCat] = useState('small')
  const [vegOnly, setVegOnly] = useState(false)
  const [maxSpice, setMaxSpice] = useState(3)
  const tabRefs = useRef([])

  const visible = useMemo(
    () => dishes.filter((d) => d.cat === cat && (!vegOnly || d.veg) && d.spice <= maxSpice),
    [cat, vegOnly, maxSpice],
  )

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((c) => [c.id, dishes.filter((d) => d.cat === c.id && (!vegOnly || d.veg) && d.spice <= maxSpice).length]),
      ),
    [vegOnly, maxSpice],
  )

  const qtyOf = (id) => feast.items.find((i) => i.key === id)?.qty ?? 0

  /* Arrow keys move between tabs, as in a native tab list. */
  const onTabKey = (event, index) => {
    const dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    event.preventDefault()
    const next = (index + dir + categories.length) % categories.length
    setCat(categories[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="menu" className="menu-sec on-paper" aria-labelledby="menu-title">
      <div className="section container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            The menu
          </Reveal>
          <Reveal as="h2" id="menu-title" className="h2" delay={0.05}>
            Order like you’re <em>at home.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Everything is made for the middle of the table. Add dishes to plan a feast for your group — we’ll tell you if
            you’re short on mains or have forgotten the neer dosa.
          </Reveal>
        </div>

        <div className="menu-sec__layout">
          <div className="menu-sec__main">
            <div className="menu-tabs" role="tablist" aria-label="Menu sections">
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={cat === c.id}
                  aria-controls="menu-panel"
                  tabIndex={cat === c.id ? 0 : -1}
                  className="menu-tabs__tab"
                  onClick={() => setCat(c.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {c.label}
                  <span className="menu-tabs__count">{counts[c.id]}</span>
                </button>
              ))}
            </div>

            <div className="menu-filters">
              <button type="button" className="chip" aria-pressed={vegOnly} onClick={() => setVegOnly((v) => !v)}>
                <Leaf size={16} /> Vegetarian only
              </button>
              <div className="menu-filters__spice" role="radiogroup" aria-label="Maximum spice">
                {SPICE_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    role="radio"
                    aria-checked={maxSpice === o.value}
                    className="menu-filters__opt"
                    onClick={() => setMaxSpice(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${cat}`}>
              <ul className="dish-list">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((dish) => (
                    <DishRow
                      key={dish.id}
                      dish={dish}
                      qty={qtyOf(dish.id)}
                      onAdd={() => onAdd({ key: dish.id, name: dish.name, price: dish.price, course: dish.course, veg: dish.veg })}
                      onQty={(q) => feast.setQty(dish.id, q)}
                    />
                  ))}
                </AnimatePresence>
              </ul>
              {visible.length === 0 && (
                <div className="menu-empty">
                  <SearchX size={28} />
                  <p>Nothing in this section matches those filters.</p>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => {
                      setVegOnly(false)
                      setMaxSpice(3)
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
            <p className="menu-sec__note">
              Prices in rupees, before 5% GST. No service charge. Tell us about allergies — most dishes can be adjusted.
            </p>
          </div>

          <FeastPanel feast={feast} onReserve={onReserve} />
        </div>
      </div>
      <Wave fill="var(--sea)" />
    </section>
  )
}
