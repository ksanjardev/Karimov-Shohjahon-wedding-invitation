import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useState } from 'react'

interface ImageRevealProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  delay?: number
}

export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  delay = 0,
}: ImageRevealProps) {
  const reducedMotion = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden bg-stone/10 ${className}`}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone/5 to-stone/15" />
      )}
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        initial={{ scale: reducedMotion ? 1 : 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </motion.div>
  )
}
