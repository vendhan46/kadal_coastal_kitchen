import { fish, preparations } from '../data/catch.js'
import { dateSeed, seeded } from './format.js'

/*
  Today's stock for the catch board. Each fish gets a stable number of kilos
  for the date; one fish is sold out on some days, as it would be at a real counter.
*/
export function todaysCatch(date = new Date()) {
  const seed = dateSeed(date)
  const soldOutIndex = seeded(seed) > 0.45 ? Math.floor(seeded(seed + 3) * fish.length) : -1
  return fish.map((item, i) => {
    const kilos = soldOutIndex === i ? 0 : Math.round((1.5 + seeded(seed + i * 17) * 9) * 2) / 2
    return { ...item, kilos, low: kilos > 0 && kilos <= 3 }
  })
}

export function prepById(id) {
  return preparations.find((p) => p.id === id)
}

/* Price for a fish, weight and preparation. Rounded to the nearest ₹10, like a real menu board. */
export function catchPrice(item, grams, prepId) {
  const prep = prepById(prepId)
  const raw = (item.per100 * grams) / 100 + (prep?.extra ?? 0)
  return Math.round(raw / 10) * 10
}

/* Rough servings: about 200 g of whole fish per person as part of a shared meal. */
export function servingsFor(grams) {
  const n = Math.round((grams / 200) * 2) / 2
  if (n <= 1) return '1'
  return Number.isInteger(n) ? String(n) : `${Math.floor(n)}–${Math.ceil(n)}`
}
