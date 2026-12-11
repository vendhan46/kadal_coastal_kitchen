import { useCallback, useMemo, useState } from 'react'

export const GST = 0.05

/*
  The feast planner: dishes picked from the menu or catch board,
  a party size, and the derived totals and course balance.
*/
export default function useFeast() {
  const [items, setItems] = useState([])
  const [party, setParty] = useState(4)

  const add = useCallback((entry) => {
    setItems((list) => {
      const existing = list.find((i) => i.key === entry.key)
      if (existing) return list.map((i) => (i.key === entry.key ? { ...i, qty: i.qty + 1 } : i))
      return [...list, { ...entry, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((key, qty) => {
    setItems((list) => (qty <= 0 ? list.filter((i) => i.key !== key) : list.map((i) => (i.key === key ? { ...i, qty } : i))))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const summary = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const gst = Math.round(subtotal * GST)
    const total = subtotal + gst
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const byCourse = items.reduce((acc, i) => ({ ...acc, [i.course]: (acc[i.course] ?? 0) + i.qty }), {})

    /* Rule of thumb from the floor team: one starter and one main per two guests, one rice or bread each. */
    const targets = {
      starter: Math.max(1, Math.ceil(party / 2)),
      main: Math.max(1, Math.ceil(party / 2)),
      base: party,
      sweet: Math.max(1, Math.ceil(party / 2)),
    }
    return { subtotal, gst, total, count, byCourse, targets, perHead: party ? total / party : total }
  }, [items, party])

  return { items, party, setParty, add, setQty, clear, ...summary }
}
