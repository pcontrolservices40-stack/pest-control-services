import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { business } from '@/config/business'

const MIN_TIME = 800   // show for at least 0.8 seconds, so it doesn't flash
const MAX_TIME = 3000  // never keep visitors waiting more than 3 seconds

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let minDone = false
    let loaded = document.readyState === 'complete'

    const finish = () => {
      if (minDone && loaded) setVisible(false)
    }

    const onLoad = () => {
      loaded = true
      finish()
    }

    const minTimer = window.setTimeout(() => {
      minDone = true
      finish()
    }, MIN_TIME)

    // Safety net: hide the screen even if the page is slow to finish loading
    const maxTimer = window.setTimeout(() => setVisible(false), MAX_TIME)

    if (!loaded) window.addEventListener('load', onLoad)

    return () => {
      window.clearTimeout(minTimer)
      window.clearTimeout(maxTimer)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  // Stop the page behind from scrolling while the screen is showing
  useEffect(() => {
    if (!visible) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          role="status"
          aria-live="polite"
        >
          <img
            src="/logo.png"
            alt={`${business.name} logo`}
            width={240}
            height={160}
            className="h-32 w-auto animate-pulse object-contain sm:h-40"
          />

          <p className="mt-4 text-center text-sm font-semibold text-brand-green sm:text-base">
            {business.tagline}
          </p>

          {/* Progress bar */}
          <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-brand-light">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-green to-brand-lime"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: MIN_TIME / 1000, ease: 'easeInOut' }}
            />
          </div>

          <span className="sr-only">Loading {business.name}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}