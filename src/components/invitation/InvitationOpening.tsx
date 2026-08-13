import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { GrainOverlay } from '../ui/GrainOverlay'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useI18n } from '../../i18n'

export function InvitationOpening({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion()
  const { t } = useI18n()
  const [opening, setOpening] = useState(false)
  useEffect(() => {
    const start = window.setTimeout(() => setOpening(true), reduced ? 450 : 1600)
    const done = window.setTimeout(onOpen, reduced ? 900 : 5550)
    return () => [start, done].forEach(window.clearTimeout)
  }, [onOpen, reduced])

  return <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7 }} className="fixed inset-0 z-[100] overflow-hidden bg-ivory">
    <motion.div animate={{ scale: opening && !reduced ? 1.03 : 1.08, opacity: opening ? 1 : 0 }} transition={{ duration: reduced ? .2 : 2.5, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${wedding.heroImage})` }} />
    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />
    <motion.div animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: reduced ? .2 : 1.2 }} className="absolute inset-0 z-30 bg-ivory" />
    <motion.div animate={{ x: opening ? '-102%' : '0%' }} transition={{ duration: reduced ? .4 : 3.4, ease: [0.76, 0, .24, 1] }} className="absolute inset-y-0 left-0 z-40 w-[52%] origin-left bg-[#f3ecdf] shadow-[12px_0_35px_rgba(23,21,18,.22)]"><div className="h-full uzbek-pattern opacity-40" /></motion.div>
    <motion.div animate={{ x: opening ? '102%' : '0%' }} transition={{ duration: reduced ? .4 : 3.4, ease: [0.76, 0, .24, 1] }} className="absolute inset-y-0 right-0 z-40 w-[52%] origin-right bg-[#f3ecdf] shadow-[-12px_0_35px_rgba(23,21,18,.22)]"><div className="h-full uzbek-pattern opacity-40" /></motion.div>
    <motion.div animate={{ opacity: opening ? 0 : 1, scale: opening ? .96 : 1 }} transition={{ duration: reduced ? .15 : .7 }} className="absolute inset-0 z-[45] flex items-center justify-center"><CoverArt invitation={t.invitation} awaits={t.awaits} /></motion.div>
    <div className="pointer-events-none absolute inset-4 z-50 border border-champagne/45 sm:inset-8" />
    <GrainOverlay />
  </motion.section>
}

function CoverArt({ invitation, awaits }: { invitation: string; awaits: string }) {
  return <div className="relative flex w-full flex-col items-center text-center">
    <p className="text-[9px] uppercase tracking-ultra text-stone">{invitation}</p>
    <div className="my-7 flex h-28 w-28 items-center justify-center rounded-full border border-champagne/60 bg-[#f3ecdf]">
      <span className="relative flex w-20 items-center justify-between font-serif text-[2rem] text-burgundy">
        <span>Sh</span><i className="absolute left-1/2 -translate-x-1/2">&</i><span>M</span>
      </span>
    </div>
    <span className="text-[9px] uppercase tracking-[.42em] text-stone">{awaits}</span>
  </div>
}
