import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Home, ShieldCheck, Sprout } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface Point {
  icon: LucideIcon
  title: string
  text: string
}

// Simple, honest points. Edit them to match how your business really works.
const points: Point[] = [
  {
    icon: Home,
    title: 'Made for homes',
    text: 'Services planned around homes of every size, from 1 BHK to bigger houses.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear guidance',
    text: 'We explain the treatment and the precautions to follow before and after the visit.',
  },
  {
    icon: Sprout,
    title: 'A healthier living space',
    text: 'Our aim is a clean, comfortable home for you and your family.',
  },
]

const focusAreas = [
  'Termite control',
  'Cockroach control',
  'Bed bug control',
  'Ant control',
  'Lizard control',
  'Rat control',
]

export default function About() {
  const { reduceAnimations } = useDeviceCapability()
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section id="about" className="section-padding bg-white" aria-labelledby="about-title">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* ---------- Image side ---------- */}
        <motion.div
          className="relative mx-auto w-full max-w-lg"
          initial={{ opacity: 0, x: reduceAnimations ? 0 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: reduceAnimations ? 0.2 : 0.7, ease: 'easeOut' }}
        >
          {/* Soft background shape */}
          <div
            className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-brand-light"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-brand-navy/5">
            {/* If technician.webp is missing, the logo is shown instead */}
            <img
              src={imageFailed ? '/logo.png' : '/images/technician.webp'}
              alt={`${business.name} technician and logo`}
              width={640}
              height={560}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="aspect-[8/7] w-full object-contain p-6"
            />
          </div>
        </motion.div>

        {/* ---------- Text side ---------- */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title="Your Trusted Partner for a"
            highlight="Pest-Free Home"
            description={`${business.name} provides pest control services for homes in ${business.city}. We deal with the pests that trouble families most, and we are always one call or WhatsApp message away.`}
          />

          <ul className="-mt-4 grid gap-4">
            {points.map(({ icon: Icon, title, text }, index) => (
              <motion.li
                key={title}
                className="flex items-start gap-4"
                initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: reduceAnimations ? 0.2 : 0.5,
                  delay: reduceAnimations ? 0 : index * 0.1,
                  ease: 'easeOut',
                }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-green">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-slate-600">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium text-brand-navy sm:text-base">
            {focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-lime" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink label="Chat on WhatsApp" />
            <CallButton variant="outline" label="Call Us" />
          </div>
        </div>
      </div>
    </section>
  )
}