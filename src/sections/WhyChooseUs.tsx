import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface Reason {
  icon: LucideIcon
  title: string
  text: string
}

const reasons: Reason[] = [
  {
    icon: ShieldCheck,
    title: '100 Days Warranty on All Services',
    text: 'Clear warranty positioning across every residential and commercial service.',
  },
  {
    icon: Sparkles,
    title: 'Professional Pest Control Solutions',
    text: 'Structured inspection and targeted treatment plans for six major pests.',
  },
  {
    icon: Building2,
    title: 'Residential & Commercial Services',
    text: 'Equipped for flats, independent houses, duplexes, offices and shops.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Products',
    text: 'Using Bayer products and no-smell options as represented by the business.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Approach',
    text: 'Polite service, clear guidance before and after visits, and honest support.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad-Wide Coverage',
    text: 'Responsive local team serving neighbourhoods across Hyderabad.',
  },
  {
    icon: ClipboardCheck,
    title: 'Transparent Enquiry Process',
    text: 'Published starting prices with direct call, WhatsApp and quick form options.',
  },
  {
    icon: Users,
    title: 'Safety-Conscious Practices',
    text: 'Careful indoor application keeping your family, pets and property in mind.',
  },
]

export default function WhyChooseUs() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="why-us"
      className="section-padding relative overflow-hidden bg-brand-navy text-white"
      aria-labelledby="why-us-title"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-sky/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Image & CTA card */}
          <motion.div
            initial={{ opacity: 0, x: reduceAnimations ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduceAnimations ? 0.2 : 0.45, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <SectionHeading
              id="why-us-title"
              light
              align="left"
              eyebrow="Why Choose Us"
              title="Trusted Pest Control Made"
              highlight="Simple & Reliable"
              description={`Here is why homeowners and offices across ${business.city} choose ${business.name} for clean, dependable pest management.`}
            />

            <div className="overflow-hidden rounded-3xl bg-white/10 p-2 ring-1 ring-white/20">
              <img
                src="/images/lizard.jpg"
                alt="Technician performing careful indoor wall treatment in a bright modern living room"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label="WhatsApp Us" trackingSource="why_us" />
              <CallButton variant="yellow" label="Call Now" trackingSource="why_us" />
            </div>
          </motion.div>

          {/* Right column: 8 reasons grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: reduceAnimations ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: reduceAnimations ? 0.2 : 0.4,
                  delay: reduceAnimations ? 0 : (index % 4) * 0.05,
                  ease: 'easeOut',
                }}
                className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur transition-all duration-200 hover:bg-white/15 hover:ring-brand-yellow/60 sm:p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy-dark">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-base font-bold !text-white">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
