import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'

export function Heritage() {
  return <section className="relative overflow-hidden bg-burgundy px-6 py-24 text-ivory sm:py-32" aria-labelledby="heritage-heading">
    <div className="absolute inset-0 opacity-[.15] uzbek-pattern" />
    <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-20">
      <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>
        <p className="text-[10px] uppercase tracking-ultra text-champagne">An Uzbek celebration</p>
        <h2 id="heritage-heading" className="mt-5 font-serif text-5xl font-light leading-none sm:text-6xl">Two hearts,<br /><i>one tradition.</i></h2>
        <p className="mt-8 max-w-md text-sm font-light leading-8 text-ivory/75">A celebration shaped by family, warm hospitality, and the beauty of a shared beginning.</p>
        <div className="mt-10 h-px w-20 bg-champagne/60" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-3 border border-champagne/40" />
        <img src={wedding.storyImages[0].src} alt={wedding.storyImages[0].alt} loading="lazy" className="relative aspect-[4/5] w-full object-cover" />
      </motion.div>
    </div>
  </section>
}
