import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useI18n, type Locale } from '../../i18n'

const labels: Record<Locale, string> = { uz: "O'z", ru: 'Ру', en: 'En' }

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n()
  const [open, setOpen] = useState(false)
  const select = (value: Locale) => { setLocale(value); setOpen(false) }

  return <div className="fixed left-4 top-4 z-[110] sm:left-6 sm:top-6">
    <motion.div layout className="flex items-center overflow-hidden rounded-full border border-ivory/25 bg-charcoal/65 shadow-[0_6px_24px_rgba(23,21,18,.15)] backdrop-blur-md">
      <button onClick={() => setOpen(!open)} aria-label="Change language" aria-expanded={open} className="flex h-10 min-w-10 items-center justify-center gap-2 px-3 text-ivory transition-colors hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne">
        <Languages size={15} strokeWidth={1.5} />
        <span className="text-[10px] uppercase tracking-[.16em]">{labels[locale]}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: 'auto', opacity: 1 }} exit={{ width: 0, opacity: 0 }} transition={{ duration: .24, ease: [0.22, 1, .36, 1] }} className="flex overflow-hidden border-l border-ivory/15">
          {(['uz', 'ru', 'en'] as Locale[]).map((item) => <button key={item} onClick={() => select(item)} aria-current={locale === item ? 'true' : undefined} className={`flex h-10 min-w-10 items-center justify-center px-2 text-[10px] uppercase tracking-[.1em] transition-colors ${locale === item ? 'bg-ivory text-charcoal' : 'text-ivory/75 hover:bg-ivory/10 hover:text-champagne'}`}>{labels[item]}</button>)}
        </motion.div>}
      </AnimatePresence>
    </motion.div>
  </div>
}
