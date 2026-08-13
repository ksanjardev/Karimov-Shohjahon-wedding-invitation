import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { ScrollIndicator } from '../ui/ScrollIndicator'
import { FloatingParticles } from '../ui/FloatingParticles'
import { GrainOverlay } from '../ui/GrainOverlay'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useI18n } from '../../i18n'

interface HeroProps {
  isRevealed: boolean
}

export function Hero({ isRevealed }: HeroProps) {
  const reducedMotion = useReducedMotion()
  const { t, locale } = useI18n()

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 30 },
    animate: isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 30 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden">
      {/* Background image with slow drift */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={reducedMotion ? {} : { scale: [1, 1.35] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        >
          <img
            src={wedding.heroImage}
            alt={`${wedding.groomName} and ${wedding.brideName}`}
            className="h-full w-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory/20 via-transparent to-transparent" />
      </div>

      <FloatingParticles count={14} />
      <GrainOverlay />

      {/* Soft light */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[60%] w-[80%] opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center top, rgba(196,168,130,0.25) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-ivory">
        <motion.p
          {...fadeUp(0.3)}
          className="font-sans text-[10px] sm:text-xs uppercase tracking-ultra text-ivory/70 mb-8"
        >
          {t.together}
        </motion.p>

        <motion.h1
          {...fadeUp(0.5)}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-none tracking-wide"
        >
          {wedding.groomName}
        </motion.h1>

        <motion.div {...fadeUp(0.7)} className="my-5 flex items-center justify-center gap-4 sm:my-7 sm:gap-6">
          <span className="h-px w-10 bg-champagne/70 sm:w-14" />
          <span className="font-serif text-4xl leading-none text-champagne sm:text-5xl">&amp;</span>
          <span className="h-px w-10 bg-champagne/70 sm:w-14" />
        </motion.div>

        <motion.h1
          {...fadeUp(0.9)}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-none tracking-wide"
        >
          {wedding.brideName}xon
        </motion.h1>

        <motion.p
          {...fadeUp(1.1)}
          className="mt-10 sm:mt-14 font-sans text-sm sm:text-base font-light tracking-wide text-ivory/80 max-w-md mx-auto leading-relaxed"
        >
          {t.invite}
        </motion.p>

        <motion.div
          {...fadeUp(1.3)}
          className="mt-8 sm:mt-10 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[10px] uppercase tracking-ultra text-champagne/70">
            {new Intl.DateTimeFormat(locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-GB', { weekday: 'long' }).format(new Date(2026, 7, 29))}
          </span>
          <span className="font-serif text-2xl sm:text-3xl font-light tracking-wider">
            {new Intl.DateTimeFormat(locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(2026, 7, 29))}
          </span>
        </motion.div>
      </div>

      {isRevealed && <ScrollIndicator />}
    </section>
  )
}
