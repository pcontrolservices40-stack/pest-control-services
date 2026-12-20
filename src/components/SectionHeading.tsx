import { motion } from 'framer-motion'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
  id?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light = false,
  id,
}: SectionHeadingProps) {
  const { reduceAnimations } = useDeviceCapability()

  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      className={`mb-9 max-w-2xl sm:mb-12 ${alignment}`}
      initial={{ opacity: 0, y: reduceAnimations ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: reduceAnimations ? 0.2 : 0.45, ease: 'easeOut' }}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
            light
              ? 'bg-white/15 text-brand-yellow ring-1 ring-white/20'
              : 'bg-brand-sky/15 text-brand-navy ring-1 ring-brand-sky/30'
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        id={id}
        className={`text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl ${
          light ? '!text-white' : '!text-brand-navy'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={light ? 'text-brand-yellow' : 'text-brand-green'}>
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            light ? 'text-white/80' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
