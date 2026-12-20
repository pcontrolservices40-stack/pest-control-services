import { motion } from 'framer-motion'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface SectionHeadingProps {
  eyebrow?: string        // small label above the title, e.g. "Our Services"
  title: string           // main title
  highlight?: string      // optional last word(s) shown in green gradient
  description?: string    // short paragraph under the title
  align?: 'center' | 'left'
  light?: boolean         // true when placed on a dark (navy/green) background
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const { reduceAnimations } = useDeviceCapability()

  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      className={`mb-10 max-w-2xl sm:mb-14 ${alignment}`}
      initial={{ opacity: 0, y: reduceAnimations ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduceAnimations ? 0.2 : 0.6, ease: 'easeOut' }}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-block rounded-full px-4 py-1 text-sm font-semibold uppercase tracking-wider ${
            light ? 'bg-white/15 text-white' : 'bg-brand-light text-brand-green'
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
          light ? '!text-white' : ''
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={light ? 'text-brand-lime' : 'text-gradient'}>{highlight}</span>
        )}
      </h2>

      {description && (
        <p className={`mt-4 text-base sm:text-lg ${light ? 'text-white/80' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}