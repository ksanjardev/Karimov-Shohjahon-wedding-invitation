import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useI18n } from '../../i18n'

export function ScrollIndicator() {
  const { t } = useI18n()
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone/70"
      aria-hidden="true"
    >
      <span className="font-sans text-[10px] uppercase tracking-ultra">{t.scroll}</span>
      <motion.div
        animate={reducedMotion ? {} : { y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-4 w-4 stroke-[1.5]" />
      </motion.div>
    </motion.div>
  )
}
