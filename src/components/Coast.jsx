import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, UtensilsCrossed } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { coastStops, photos } from '../data/site.js'
import './Coast.css'

const EASE = [0.22, 1, 0.36, 1]
const COASTLINE = 'M134 0 C122 24 112 48 118 70 S132 128 140 170 S156 232 168 268 S192 334 206 372 S226 420 236 440'
const LAND = `${COASTLINE} L320 440 L320 0 Z`
const ROUTE = coastStops.map((s, i) => `${i ? 'L' : 'M'}${s.x - 22} ${s.y}`).join(' ')

export default function Coast() {
  const [active, setActive] = useState(0)
  const stop = coastStops[active]
  const pinRefs = useRef([])

  const onKey = (event, index) => {
    const dir = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0
    if (!dir) return
    event.preventDefault()
    const next = (index + dir + coastStops.length) % coastStops.length
    setActive(next)
    pinRefs.current[next]?.focus()
  }

  return (
    <section id="coast" className="section coast" aria-labelledby="coast-title">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            The coast
          </Reveal>
          <Reveal as="h2" id="coast-title" className="h2" delay={0.05}>
            1,180 km of coastline, <em>one kitchen.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Our cooks come from four stretches of the west coast, and so do the recipes. Walk the coast south to see what
            each one brings to the table.
          </Reveal>
        </div>

        <div className="coast__grid">
          <Reveal className="coast__map" y={20}>
            <svg viewBox="0 0 320 440" role="img" aria-labelledby="coast-map-title">
              <title id="coast-map-title">Map of India’s west coast from Konkan to Kerala, with four highlighted regions</title>
              <rect width="320" height="440" fill="var(--foam)" />
              {/* Sea texture */}
              {Array.from({ length: 9 }, (_, i) => (
                <path
                  key={i}
                  d={`M${8 + (i % 2) * 20} ${30 + i * 48}c6 0 6-4 12-4s6 4 12 4 6-4 12-4`}
                  fill="none"
                  stroke="var(--sea-3)"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ))}
              <path d={LAND} fill="var(--shell)" />
              <path d={COASTLINE} fill="none" stroke="var(--sea)" strokeWidth="2" />
              <motion.path
                d={ROUTE}
                fill="none"
                stroke="var(--chilli)"
                strokeWidth="2"
                strokeDasharray="4 6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <text x="250" y="200" className="coast__land-label">
                INDIA
              </text>
              <text x="30" y="250" className="coast__sea-label">
                Arabian Sea
              </text>
            </svg>

            <div className="coast__pins" role="tablist" aria-label="Coastal regions" aria-orientation="vertical">
              {coastStops.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => (pinRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`coast-tab-${s.id}`}
                  aria-selected={active === i}
                  aria-controls="coast-panel"
                  tabIndex={active === i ? 0 : -1}
                  className={`coast__pin ${s.x > 180 ? 'coast__pin--left' : ''}`}
                  style={{ left: `${(s.x / 320) * 100}%`, top: `${(s.y / 440) * 100}%` }}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="coast__dot" aria-hidden="true" />
                  <span className="coast__pin-label">{s.name}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="coast__panel" id="coast-panel" role="tabpanel" aria-labelledby={`coast-tab-${stop.id}`}>
            <AnimatePresence mode="wait">
              <motion.article
                key={stop.id}
                className="coast__story"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <SmartImage id={stop.photo} alt={`${stop.signature}, a dish from ${stop.name}`} sizes="(max-width: 960px) 90vw, 40vw" className="coast__photo" />
                <div className="coast__body">
                  <p className="coast__index">
                    {String(active + 1).padStart(2, '0')} / {String(coastStops.length).padStart(2, '0')} · {stop.towns}
                  </p>
                  <h3 className="h3">{stop.name}</h3>
                  <p className="coast__text">{stop.story}</p>
                  <dl className="coast__facts">
                    <div>
                      <dt>
                        <UtensilsCrossed size={15} aria-hidden="true" /> Order this
                      </dt>
                      <dd>{stop.signature}</dd>
                    </div>
                    <div>
                      <dt>
                        <Sparkles size={15} aria-hidden="true" /> Key ingredient
                      </dt>
                      <dd>{stop.ingredient}</dd>
                    </div>
                  </dl>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="kitchen">
          <Reveal className="kitchen__photo kitchen__photo--a">
            <SmartImage id={photos.kitchen} alt="A cook working over a flaming pan in the kitchen" sizes="(max-width: 860px) 90vw, 45vw" />
          </Reveal>
          <Reveal className="kitchen__photo kitchen__photo--b" delay={0.1}>
            <SmartImage id={photos.prep} alt="Chopping green chillies and shallots on a board" sizes="(max-width: 860px) 60vw, 25vw" />
          </Reveal>
          <Reveal className="kitchen__copy" delay={0.15}>
            <p className="hand kitchen__quote">“If the fish isn’t good enough for my mother, it isn’t going on the board.”</p>
            <p className="kitchen__by">— Chef Lavina Pinto, from Kundapura</p>
            <p className="kitchen__text">
              Lavina opened KADAL in 2019 with three cooks and a borrowed tawa. Today the kitchen has eleven people from
              seven coastal towns, and every curry still starts with masala ground in the morning.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
