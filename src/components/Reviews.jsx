import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import { reviews } from '../data/site.js'
import './Reviews.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const review = reviews[index]
  const go = (dir) => setIndex((i) => (i + dir + reviews.length) % reviews.length)

  /* Gentle autoplay that stops while the pointer or keyboard focus is inside. */
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => go(1), 7000)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section
      className="reviews"
      aria-labelledby="reviews-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container reviews__inner">
        <Reveal className="reviews__score">
          <h2 id="reviews-title" className="reviews__title">
            What the table said
          </h2>
          <p className="reviews__big">4.8</p>
          <p className="reviews__stars" aria-label="Rated 4.8 out of 5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={20} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            ))}
          </p>
          <p className="reviews__count">2,310 Google reviews</p>
        </Reveal>

        <div className="reviews__stage" aria-roledescription="carousel" aria-label="Guest reviews">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              className="reviews__quote"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${reviews.length}`}
            >
              <blockquote>
                <p>“{review.quote}”</p>
              </blockquote>
              <figcaption>
                <b>{review.name}</b> · {review.meta} · {'★'.repeat(review.rating)}
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="reviews__controls">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review">
              <ArrowLeft size={20} />
            </button>
            <div className="reviews__dots">
              {reviews.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  className={i === index ? 'is-active' : ''}
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next review">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
