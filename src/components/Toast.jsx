import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import './Toast.css'

/* Short confirmation after adding to the feast, with a jump to the planner. */
export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(onDone, 2800)
    return () => window.clearTimeout(timer)
  }, [toast, onDone])

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="toast__icon" aria-hidden="true">
              <Check size={16} strokeWidth={3} />
            </span>
            {toast.text}
            <a href="#feast" className="toast__link">
              View
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
