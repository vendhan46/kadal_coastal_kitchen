import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu as MenuIcon, Phone, X } from 'lucide-react'
import Logo from './ui/Logo.jsx'
import useDialog from '../lib/useDialog.js'
import { contact, navLinks } from '../data/site.js'
import { serviceStatus } from '../lib/hours.js'
import './Navbar.css'

const EASE = [0.22, 1, 0.36, 1]
const SECTION_IDS = navLinks.map((link) => link.id)

/* Past the top of the page, and which section is in view. */
function useScrollState(ids) {
  const [state, setState] = useState({ scrolled: false, active: null })

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let active = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) active = id
      }
      setState({ scrolled: window.scrollY > 24, active })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [ids])

  return state
}

export default function Navbar({ onReserve }) {
  const { scrolled, active } = useScrollState(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { panelRef, initialFocusRef } = useDialog(open, close)
  const status = serviceStatus()

  useEffect(() => {
    if (!open) return
    const onResize = () => window.innerWidth > 1024 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <Logo onClick={close} />

        <nav className="nav__desktop" aria-label="Primary">
          <ul className="nav__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="nav__link" aria-current={active === link.id ? 'true' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <span className={`nav__status ${status.open ? 'is-open' : ''}`}>
            <i aria-hidden="true" />
            {status.label}
          </span>
          <button type="button" className="btn btn--chilli btn--sm nav__cta" onClick={() => onReserve()}>
            Reserve a table
          </button>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon size={22} strokeWidth={2} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            className="drawer-menu on-sea"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <div className="container drawer-menu__top">
              <Logo onClick={close} tone="sand" />
              <button ref={initialFocusRef} type="button" className="nav__toggle drawer-menu__close" aria-label="Close menu" onClick={close}>
                <X size={24} strokeWidth={2} />
              </button>
            </div>
            <nav className="container drawer-menu__body" aria-label="Mobile">
              <ul>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <a href={`#${link.id}`} className="drawer-menu__link" onClick={close}>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container drawer-menu__foot">
              <button
                type="button"
                className="btn btn--turmeric btn--block"
                onClick={() => {
                  close()
                  onReserve()
                }}
              >
                Reserve a table
              </button>
              <a href={contact.phoneHref} className="drawer-menu__phone">
                <Phone size={16} /> {contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
