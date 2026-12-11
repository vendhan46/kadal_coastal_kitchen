import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Menu from './components/Menu.jsx'
import CatchBoard from './components/CatchBoard.jsx'
import Coast from './components/Coast.jsx'
import Reviews from './components/Reviews.jsx'
import Events from './components/Events.jsx'
import Faq from './components/Faq.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import ReservationDrawer from './components/ReservationDrawer.jsx'
import MobileBar from './components/MobileBar.jsx'
import Toast from './components/Toast.jsx'
import useFeast from './lib/useFeast.js'

export default function App() {
  const feast = useFeast()
  /* Reservation drawer: null when closed, otherwise prefill options (party, note, withFeast) */
  const [reservation, setReservation] = useState(null)
  const [toast, setToast] = useState(null)

  const openReservation = useCallback((prefill = {}) => setReservation(prefill), [])
  const closeReservation = useCallback(() => setReservation(null), [])

  /* Anything added to the feast (menu dish or a fish from the board) comes through here. */
  const addToFeast = useCallback(
    (entry) => {
      feast.add(entry)
      setToast({ id: Date.now(), text: `${entry.name} added to your feast` })
    },
    [feast.add],
  )

  return (
    <MotionConfig reducedMotion="user">
      <a href="#menu" className="skip-link">
        Skip to the menu
      </a>
      <Navbar onReserve={openReservation} />
      <main id="top">
        <Hero onReserve={openReservation} />
        <Marquee />
        <Menu feast={feast} onAdd={addToFeast} onReserve={openReservation} />
        <CatchBoard onAdd={addToFeast} />
        <Coast />
        <Reviews />
        <Events onReserve={openReservation} />
        <Faq />
        <Visit onReserve={openReservation} />
      </main>
      <Footer />
      <MobileBar feastCount={feast.count} onReserve={openReservation} />
      <Toast toast={toast} onDone={() => setToast(null)} />
      <ReservationDrawer prefill={reservation} feast={feast} onClose={closeReservation} />
    </MotionConfig>
  )
}
