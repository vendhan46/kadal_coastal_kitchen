import { hours } from '../data/site.js'
import { dateSeed, hourLabel, seeded } from './format.js'

export const SERVICES = { lunch: 'Lunch', dinner: 'Dinner' }

/* Whether the kitchen is serving right now, and what happens next. */
export function serviceStatus(now = new Date()) {
  const today = hours[now.getDay()]
  const h = now.getHours() + now.getMinutes() / 60

  if (today) {
    for (const key of ['lunch', 'dinner']) {
      const [open, close] = today[key]
      if (h >= open && h < close) {
        const lastOrders = close - 0.5
        return {
          open: true,
          service: key,
          label: `${SERVICES[key]} is on`,
          detail: h >= lastOrders ? `Last orders now · closes ${hourLabel(close)}` : `Kitchen open until ${hourLabel(close)}`,
        }
      }
      if (h < open) {
        return { open: false, service: key, label: `Closed now`, detail: `${SERVICES[key]} from ${hourLabel(open)} today` }
      }
    }
  }

  for (let i = 1; i <= 7; i++) {
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const day = hours[next.getDay()]
    if (day) {
      const when = i === 1 ? 'tomorrow' : next.toLocaleDateString('en-IN', { weekday: 'long' })
      return { open: false, service: 'lunch', label: 'Closed now', detail: `Lunch from ${hourLabel(day.lunch[0])} ${when}` }
    }
  }
  return { open: false, service: null, label: 'Closed', detail: '' }
}

/* The next `count` calendar days from today, with closed days flagged. */
export function upcomingDays(count = 14, from = new Date()) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    return { date, closed: !hours[date.getDay()], offset: i, key: date.toISOString().slice(0, 10) }
  })
}

/*
  Table slots every 30 minutes, last seating an hour before close.
  A stable share is marked full (more on weekends, more for bigger parties)
  so the calendar looks lived-in without changing between renders.
*/
export function slotsFor(date, service, party = 2, now = new Date()) {
  const day = hours[date.getDay()]
  if (!day) return []
  const [open, close] = day[service]
  const isToday = date.toDateString() === now.toDateString()
  const nowH = now.getHours() + now.getMinutes() / 60
  const weekend = [0, 5, 6].includes(date.getDay())
  const pressure = 0.32 + (weekend ? 0.22 : 0) + Math.min(party, 10) * 0.025

  const slots = []
  for (let h = open; h <= close - 1; h += 0.5) {
    const r = seeded(dateSeed(date) + h * 11 + (service === 'dinner' ? 97 : 0))
    const past = isToday && h <= nowH + 0.5
    const full = r < pressure
    const tables = full ? 0 : Math.max(1, Math.round((r - pressure) * 8))
    slots.push({ hour: h, available: !past && !full, past, tables })
  }
  return slots
}
