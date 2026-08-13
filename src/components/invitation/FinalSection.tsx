import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { GrainOverlay } from '../ui/GrainOverlay'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function FinalSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={reducedMotion ? {} : { scale: [1.05, 1.1] }}
          transition={{ duration: 25, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        >
          <img
            src={wedding.heroImage}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/50 to-charcoal/30" />
      </div>

      <GrainOverlay />

      <div className="relative z-10 mx-auto max-w-2xl px-6 py-24 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-sm sm:text-base font-light leading-[1.8] text-ivory/80"
        >
          {wedding.finalMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide">
            {wedding.groomName}
            <span className="mx-3 sm:mx-4 font-serif italic text-champagne/70">&</span>
            {wedding.brideName}
          </h2>
          <p className="mt-6 font-sans text-xs uppercase tracking-ultra text-ivory/50">
            {wedding.formattedDate}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 h-px w-16 mx-auto bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
        />
      </div>
    </section>
  )
}
