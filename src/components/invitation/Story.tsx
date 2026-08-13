import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { SectionHeading } from '../ui/SectionHeading'
import { useI18n } from '../../i18n'

export function Story() {
  const { t } = useI18n()
  return <section className="overflow-hidden px-6 py-24 sm:py-32"><div className="mx-auto max-w-6xl">
    <SectionHeading title={t.story} subtitle={t.storySub} />
    <div className="mt-16 grid items-center gap-10 md:grid-cols-12 md:gap-16">
      <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-md font-serif text-2xl font-light leading-relaxed text-charcoal/75 md:col-span-4">{t.storyText}</motion.p>
      <motion.figure initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .9 }} className="md:col-span-8"><img src={wedding.storyImages[1].src} alt={wedding.storyImages[1].alt} loading="lazy" className="aspect-[16/10] w-full object-cover" /><figcaption className="mt-3 text-right text-[9px] uppercase tracking-ultra text-stone">{t.storyCaption}</figcaption></motion.figure>
    </div>
  </div></section>
}
