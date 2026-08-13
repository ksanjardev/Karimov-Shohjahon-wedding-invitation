import { motion } from 'framer-motion'
import { MapPin, ExternalLink, Navigation } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { useI18n } from '../../i18n'

export function Venue() {
  const { t, locale } = useI18n()
  const formattedDate = new Intl.DateTimeFormat(locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(2026, 7, 29))
  return (
    <section className="py-24 sm:py-32 md:py-40 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title={t.venue} subtitle={t.venueSub} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
            {wedding.venue.name}
          </h3>

          <div className="mt-6 flex items-center justify-center gap-2 text-stone">
            <MapPin className="h-4 w-4 text-champagne flex-shrink-0" />
            <p className="font-sans text-sm sm:text-base font-light leading-relaxed">
              {wedding.venue.address}
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            <div className="text-center">
              <p className="font-sans text-[10px] uppercase tracking-ultra text-champagne mb-2">{t.date}</p>
              <p className="font-serif text-lg text-charcoal">{formattedDate}</p>
            </div>
            <div className="hidden sm:block h-8 w-px bg-charcoal/10" />
            <div className="text-center">
              <p className="font-sans text-[10px] uppercase tracking-ultra text-champagne mb-2">{t.time}</p>
              <p className="font-serif text-lg text-charcoal">{wedding.time}</p>
            </div>
          </div>

          <div className="mt-12">
            <a
              href={wedding.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="gap-2">
                <ExternalLink className="h-3.5 w-3.5" />
                {t.maps}
              </Button>
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-12 overflow-hidden border border-champagne/30 bg-burgundy px-6 py-12 text-ivory sm:px-12 sm:py-16"
          >
            <div className="absolute inset-0 uzbek-pattern opacity-15" aria-hidden="true" />
            <div className="relative mx-auto max-w-md text-center">
              <Navigation className="mx-auto h-7 w-7 text-champagne" strokeWidth={1.25} aria-hidden="true" />
              <p className="mt-5 font-sans text-[10px] uppercase tracking-ultra text-champagne">{t.awaitsVenue}</p>
              <p className="mt-3 font-serif text-3xl font-light">{wedding.venue.name}</p>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ivory/75">{t.directions}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
