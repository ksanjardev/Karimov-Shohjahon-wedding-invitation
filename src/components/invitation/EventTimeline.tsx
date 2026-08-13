import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { SectionHeading } from '../ui/SectionHeading'

export function EventTimeline() {
  return (
    <section className="py-24 sm:py-32 md:py-40 px-6">
      <div className="mx-auto max-w-2xl">
        <SectionHeading title="The Day" subtitle="Schedule of events" />

        <div className="mt-16 sm:mt-20 relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-champagne/40 via-champagne/20 to-transparent" />

          <div className="space-y-10 sm:space-y-12">
            {wedding.events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex gap-6 sm:gap-8 pl-0"
              >
                {/* Dot */}
                <div className="relative z-10 mt-1.5 flex-shrink-0">
                  <div className="h-[15px] w-[15px] sm:h-[23px] sm:w-[23px] rounded-full border border-champagne/50 bg-ivory flex items-center justify-center">
                    <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-champagne/60" />
                  </div>
                </div>

                <div className="flex-1 pb-2">
                  <time className="font-sans text-xs sm:text-sm uppercase tracking-widest text-champagne">
                    {event.time}
                  </time>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-light text-charcoal">
                    {event.title}
                  </h3>
                  {event.description && (
                    <p className="mt-2 font-sans text-sm font-light text-stone leading-relaxed">
                      {event.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
