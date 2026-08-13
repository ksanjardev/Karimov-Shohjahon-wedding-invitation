import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { Countdown } from './Countdown'

export function DateSection() {
  return (
    <section className="relative py-24 sm:py-32 md:py-40 px-6 bg-charcoal text-ivory overflow-hidden">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-sans text-[10px] uppercase tracking-ultra text-champagne/70 mb-12"
        >
          Save the date
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="flex flex-col items-center gap-2 sm:gap-4"
        >
          <span className="font-sans text-xs sm:text-sm uppercase tracking-widest text-ivory/60">
            {wedding.dayOfWeek}
          </span>
          <span className="font-serif text-7xl sm:text-8xl md:text-9xl font-light leading-none text-ivory">
            {wedding.dayNumber}
          </span>
          <span className="font-serif text-3xl sm:text-4xl font-light italic text-champagne/80">
            {wedding.month}
          </span>
          <span className="font-sans text-sm uppercase tracking-ultra text-ivory/50">
            {wedding.year}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 sm:mt-20"
        >
          <div className="mx-auto mb-10 h-px w-16 bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
          <p className="font-serif text-lg sm:text-xl italic text-ivory/60 mb-10">
            Counting down to forever
          </p>
          <Countdown variant="dark" className="max-w-lg mx-auto" />
        </motion.div>
      </div>
    </section>
  )
}
