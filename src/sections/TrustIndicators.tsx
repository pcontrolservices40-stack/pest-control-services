import { motion } from 'framer-motion'
import { Bug, Home, MapPin, MessageCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface Indicator {
  icon: LucideIcon
  title: string
  text: string
}

// Only facts that are true for the business. No made-up numbers or claims.
const indicators: Indicator[] = [
  {
    icon: Bug,
    title: `${services.length} Pest Control Services`,
    text: 'Termite, cockroach, bed bug, ant, lizard and rat control',
  },
  {
    icon: Home,
    title: 'For Every Home Size',
    text: '1 BHK, 2 BHK, 3 BHK and above',
  },
  {
    icon: MapPin,
    title: `Serving ${business.city}`,
    text: 'Home pest control across the city',
  },
  {
    icon: MessageCircle,
    title: 'Easy Enquiry',
    text: 'Just call or message us on WhatsApp',
  },
]

export default function TrustIndicators() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      aria-label="Why customers contact us"
      className="relative z-10 -mt-6 pb-4 sm:-mt-10"
    >
      <div className="container-page">
        <ul className="grid gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-brand-navy/5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
          {indicators.map(({ icon: Icon, title, text }, index) => (
            <motion.li
              key={title}
              className="flex items-start gap-4 rounded-2xl p-3 transition hover:bg-brand-light"
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.5,
                delay: reduceAnimations ? 0 : index * 0.1,
                ease: 'easeOut',
              }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold leading-snug">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}