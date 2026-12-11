import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Clock, Fish } from 'lucide-react'
import SmartImage from './ui/SmartImage.jsx'
import { LineReveal } from './ui/Reveal.jsx'
import { photos, stats } from '../data/site.js'
import { serviceStatus } from '../lib/hours.js'
import { todaysCatch } from '../lib/catch.js'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: setShown })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref}>
      {decimals ? shown.toFixed(decimals) : Math.round(shown).toLocaleString('en-IN')}
    </span>
  )
}

/* Circular text that slowly turns: the restaurant's stamp. */
function Stamp() {
  const text = 'FRESH CATCH · EVERY MORNING · KORAMANGALA · '
  return (
    <div className="stamp" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="stamp__ring">
        <defs>
          <path id="stamp-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text>
          <textPath href="#stamp-path">{text}</textPath>
        </text>
      </svg>
      <Fish className="stamp__fish" size={30} strokeWidth={1.75} />
    </div>
  )
}

export default function Hero({ onReserve }) {
  const status = serviceStatus()
  const board = useMemo(() => todaysCatch(), [])
  const inStock = board.filter((f) => f.kilos > 0)
  const soldOut = board.find((f) => f.kilos === 0)

  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], [0, -80])
  const sink = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Coastal kitchen · Koramangala, Bengaluru
          </motion.p>

          <LineReveal
            as="h1"
            id="hero-title"
            className="display hero__title"
            lines={[
              'The west coast,',
              <>
                cooked by <em>the tide.</em>
              </>,
            ]}
          />

          <motion.p
            className="lead hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          >
            Fish off the overnight run from Mangaluru and Karwar, curries from home kitchens between Malvan and Kochi, and
            neer dosa thin enough to read through. Pick your fish, pick how it’s cooked.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          >
            <button type="button" className="btn btn--chilli" onClick={() => onReserve()}>
              Reserve a table
            </button>
            <a href="#catch" className="btn btn--outline">
              See today’s catch
              <ArrowDown size={18} />
            </a>
          </motion.div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="hero__stat-value">
                  <CountUp value={s.value} decimals={s.decimals} />
                </dd>
                <dd className="hero__stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__arch"
            style={{ y: lift }}
            initial={{ clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)' }}
            animate={{ clipPath: 'inset(0% 0 0 0 round 999px 999px 28px 28px)' }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
          >
            <SmartImage id={photos.hero} alt="Fresh fish, prawns, crab and shellfish laid out on crushed ice" sizes="(max-width: 900px) 90vw, 40vw" priority />
          </motion.div>

          <motion.div
            className="hero__plate"
            style={{ y: sink }}
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.55 }}
          >
            <SmartImage id={photos.heroPlate} alt="Fish in a turmeric and coconut curry" sizes="240px" priority />
          </motion.div>

          <motion.p
            className="hand hero__note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            aria-hidden="true"
          >
            landed at 4 a.m. ↘
          </motion.p>

          <Stamp />

          <motion.aside
            className="service-card"
            aria-label="Kitchen status and today's catch"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
          >
            <p className={`service-card__status ${status.open ? 'is-open' : ''}`}>
              <i aria-hidden="true" />
              {status.label}
            </p>
            <p className="service-card__detail">
              <Clock size={14} aria-hidden="true" /> {status.detail}
            </p>
            <p className="service-card__label">On the board today</p>
            <ul className="service-card__fish">
              {inStock.slice(0, 5).map((f) => (
                <li key={f.id} className={f.low ? 'is-low' : ''}>
                  {f.name}
                </li>
              ))}
              {soldOut && <li className="is-out">{soldOut.name}</li>}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
