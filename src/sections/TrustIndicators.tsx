import { motion } from 'framer-motion'
import { BadgeCheck, ShieldCheck, Sprout, Wind } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface TrustCard {
  icon: LucideIcon
  title: string
  highlightLabel: string
  text: string
  featured?: boolean
  iconBg: string
}

const trustCards: TrustCard[] = [
  {
    icon: ShieldCheck,
    highlightLabel: 'Highlighted Guarantee*',
    title: '100 Days Warranty',
    text: 'Warranty coverage on all services for added peace of mind.',
    featured: true,
    iconBg: 'bg-brand-yellow text-brand-navy-dark',
  },
  {
    icon: Wind,
    highlightLabel: '100% No Smell*',
    title: 'No-Smell Chemicals',
    text: 'Products selected with customer comfort and fresh indoor air in mind.',
    iconBg: 'bg-brand-sky/20 text-brand-navy',
  },
  {
    icon: Sprout,
    highlightLabel: '100% No Harm*',
    title: 'Safety-Focused Treatment',
    text: 'Careful application practices for family, pets, homes and workplaces.',
    iconBg: 'bg-brand-green/15 text-brand-green',
  },
  {
    icon: BadgeCheck,
    highlightLabel: 'Quality Brand*',
    title: 'Bayer Company Products',
    text: 'Using Bayer products as represented by the business.',
    iconBg: 'bg-brand-navy/10 text-brand-navy',
  },
]

export default function TrustIndicators() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      aria-label="Trust and safety commitments"
      className="bg-brand-light pb-12 pt-2 sm:pb-16"
    >
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustCards.map(({ icon: Icon, highlightLabel, title, text, featured, iconBg }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.4,
                delay: reduceAnimations ? 0 : index * 0.07,
                ease: 'easeOut',
              }}
              className={`flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                featured
                  ? 'bg-brand-navy text-white shadow-elevated ring-2 ring-brand-yellow'
                  : 'bg-white text-brand-charcoal shadow-card ring-1 ring-brand-navy/10 hover:shadow-soft'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm ${iconBg}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${
                    featured
                      ? 'bg-brand-yellow text-brand-navy-dark'
                      : 'bg-brand-light text-brand-navy'
                  }`}
                >
                  {highlightLabel}
                </span>
              </div>

              <h3
                className={`mt-4 text-lg font-extrabold leading-snug ${
                  featured ? '!text-white' : '!text-brand-navy'
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  featured ? 'text-white/85' : 'text-slate-600'
                }`}
              >
                {text}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          *Service claims such as 100% No Smell, 100% No Harm, Bayer products and 100 Days Warranty
          are presented as represented by Hyderabads Pest Control.
        </p>
      </div>
    </section>
  )
}
