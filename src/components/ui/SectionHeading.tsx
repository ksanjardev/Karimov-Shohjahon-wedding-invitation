import { motion } from 'framer-motion'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {subtitle && (
        <p className="font-sans text-[10px] uppercase tracking-ultra text-champagne mb-4">
          {subtitle}
        </p>
      )}
      <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-charcoal tracking-wide">
        {title}
      </h2>
      <div
        className={`mt-6 h-px w-16 bg-gradient-to-r from-transparent via-champagne/60 to-transparent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  )
}
