import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { SectionHeading } from '../ui/SectionHeading'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const aspectClasses: Record<string, string> = {
  portrait: 'row-span-2 aspect-[3/4]',
  landscape: 'col-span-2 aspect-[16/10]',
  square: 'aspect-square',
}

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const reducedMotion = useReducedMotion()
  const images = wedding.galleryImages

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % images.length)
  }, [lightboxIndex, images.length])

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)
  }, [lightboxIndex, images.length])

  useEffect(() => {
    if (lightboxIndex === null) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, goNext, goPrev])

  return (
    <section className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 bg-[#F3EFE6]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Moments" subtitle="Captured in time" />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 auto-rows-[minmax(140px,auto)]">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (index % 4) * 0.08 }}
              onClick={() => openLightbox(index)}
              className={`group relative overflow-hidden rounded-sm bg-stone/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 ${
                aspectClasses[image.aspect ?? 'square']
              } ${index === 0 ? 'col-span-2 row-span-2' : ''}`}
              aria-label={`View ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/95 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery viewer"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center text-ivory/70 hover:text-ivory transition-colors"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center text-ivory/50 hover:text-ivory transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center text-ivory/50 hover:text-ivory transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <p className="absolute bottom-6 font-sans text-xs text-ivory/40 tracking-widest">
              {lightboxIndex + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
