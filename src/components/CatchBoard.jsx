import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Anchor, Plus, Timer, Users } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import Wave from './ui/Wave.jsx'
import { preparations } from '../data/catch.js'
import { catchPrice, prepById, servingsFor, todaysCatch } from '../lib/catch.js'
import { formatINR, shortDate } from '../lib/format.js'
import './CatchBoard.css'

const EASE = [0.22, 1, 0.36, 1]

/*
  Pick a fish from today's board, a weight and a preparation.
  Preparations the kitchen won't do for that fish are disabled, not hidden,
  so guests can see why.
*/
export default function CatchBoard({ onAdd }) {
  const board = useMemo(() => todaysCatch(), [])
  const firstAvailable = board.find((f) => f.kilos > 0)
  const [fishId, setFishId] = useState(firstAvailable.id)
  const fish = board.find((f) => f.id === fishId)
  const [grams, setGrams] = useState(Math.max(fish.min, 400))
  const [prepId, setPrepId] = useState(fish.styles[0])

  const chooseFish = (item) => {
    if (!item.kilos) return
    setFishId(item.id)
    setGrams((g) => Math.min(item.max, Math.max(item.min, Math.round(g / item.step) * item.step)))
    setPrepId((p) => (item.styles.includes(p) ? p : item.styles[0]))
  }

  const prep = prepById(prepId)
  const price = catchPrice(fish, grams, prepId)

  const add = () =>
    onAdd({
      key: `catch-${fish.id}-${prepId}-${grams}`,
      name: `${fish.name}, ${prep.name.toLowerCase()}`,
      detail: `${grams} g · from today’s catch`,
      price,
      course: 'main',
      veg: false,
    })

  return (
    <section id="catch" className="catch on-sea" aria-labelledby="catch-title">
      <div className="section container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Today’s catch · {shortDate(new Date())}
          </Reveal>
          <Reveal as="h2" id="catch-title" className="h2" delay={0.05}>
            Pick the fish. <em>Pick the fire.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            The board is rewritten every morning when the van gets in. Choose a fish, how much of it, and how you’d like it
            cooked. When a fish is gone, it’s gone.
          </Reveal>
        </div>

        <div className="catch__grid">
          {/* The chalkboard */}
          <Reveal className="board" y={20}>
            <p className="board__heading hand">Fresh this morning</p>
            <ul className="board__list" role="radiogroup" aria-label="Choose a fish">
              {board.map((item) => {
                const selected = item.id === fishId
                const out = item.kilos === 0
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-disabled={out}
                      className={`board__row ${selected ? 'is-selected' : ''} ${out ? 'is-out' : ''}`}
                      onClick={() => chooseFish(item)}
                    >
                      <span className="board__name">
                        <span className="hand">{item.name}</span>
                        <small>{item.local}</small>
                      </span>
                      <span className="board__price">
                        {out ? (
                          <span className="board__sold hand">sold out!</span>
                        ) : (
                          <>
                            <span className="hand">{formatINR(item.per100)}</span>
                            <small>/100 g</small>
                          </>
                        )}
                      </span>
                      {!out && (
                        <span className={`board__stock ${item.low ? 'is-low' : ''}`}>
                          {item.low ? `only ${item.kilos} kg left` : `${item.kilos} kg in`}
                        </span>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          {/* The builder */}
          <Reveal className="builder" y={20} delay={0.08}>
            <AnimatePresence mode="wait">
              <motion.div
                key={fish.id}
                className="builder__fish"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <h3 className="h3">{fish.name}</h3>
                <p className="builder__note">
                  <Anchor size={15} aria-hidden="true" /> {fish.harbour} · {fish.note}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="builder__weight">
              <label htmlFor="catch-weight">
                How much? <output htmlFor="catch-weight">{grams} g</output>
              </label>
              <input
                id="catch-weight"
                type="range"
                min={fish.min}
                max={fish.max}
                step={fish.step}
                value={grams}
                onChange={(e) => setGrams(Number(e.target.value))}
                style={{ '--fill': `${((grams - fish.min) / (fish.max - fish.min)) * 100}%` }}
                aria-valuetext={`${grams} grams, serves ${servingsFor(grams)}`}
              />
              <div className="builder__scale" aria-hidden="true">
                <span>{fish.min} g</span>
                <span>{fish.max} g</span>
              </div>
            </div>

            <fieldset className="builder__preps">
              <legend>How should we cook it?</legend>
              <div className="builder__prep-grid">
                {preparations.map((p) => {
                  const allowed = fish.styles.includes(p.id)
                  return (
                    <label key={p.id} className={`prep ${allowed ? '' : 'is-disabled'}`}>
                      <input
                        type="radio"
                        name="prep"
                        value={p.id}
                        checked={prepId === p.id}
                        disabled={!allowed}
                        onChange={() => setPrepId(p.id)}
                      />
                      <span className="prep__name">{p.name}</span>
                      <span className="prep__note">{allowed ? p.note : 'Not for this fish'}</span>
                      {allowed && p.extra > 0 && <span className="prep__extra">+{formatINR(p.extra)}</span>}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="builder__result">
              <dl className="builder__facts">
                <div>
                  <dt>
                    <Users size={15} aria-hidden="true" /> Serves
                  </dt>
                  <dd>{servingsFor(grams)}</dd>
                </div>
                <div>
                  <dt>
                    <Timer size={15} aria-hidden="true" /> On the table in
                  </dt>
                  <dd>~{prep.minutes} min</dd>
                </div>
              </dl>
              <div className="builder__price">
                <motion.span key={price} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3, ease: EASE }}>
                  {formatINR(price)}
                </motion.span>
                <small>before GST</small>
              </div>
              <button type="button" className="btn btn--turmeric" onClick={add}>
                <Plus size={18} strokeWidth={2.5} /> Add to feast
              </button>
            </div>
          </Reveal>
        </div>
      </div>
      <Wave fill="var(--sand)" />
    </section>
  )
}
