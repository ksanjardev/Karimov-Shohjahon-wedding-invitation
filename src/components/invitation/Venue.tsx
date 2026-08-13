import { motion } from 'framer-motion'
import { MapPin, ExternalLink } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'

export function Venue() {
  return (
    <section className="py-24 sm:py-32 md:py-40 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="The Venue" subtitle="Where we celebrate" />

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
              <p className="font-sans text-[10px] uppercase tracking-ultra text-champagne mb-2">Date</p>
              <p className="font-serif text-lg text-charcoal">{wedding.formattedDate}</p>
            </div>
            <div className="hidden sm:block h-8 w-px bg-charcoal/10" />
            <div className="text-center">
              <p className="font-sans text-[10px] uppercase tracking-ultra text-champagne mb-2">Time</p>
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
                Open in Google Maps
              </Button>
            </a>
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12 aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-sm border border-charcoal/5 bg-stone/5"
          >
            <iframe
              title={`Map of ${wedding.venue.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(wedding.venue.address)}&output=embed`}
              className="h-full w-full border-0 grayscale-[30%] opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
