import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollVisibility } from '../../hooks/useScrollVisibility'
import { useI18n } from '../../i18n'

export function BackToTop() {
  const { t } = useI18n()
  const visible = useScrollVisibility(600)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          aria-label={t.top}
          className="fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-ivory/90 text-charcoal shadow-sm backdrop-blur-sm transition-colors hover:border-champagne/40 hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
