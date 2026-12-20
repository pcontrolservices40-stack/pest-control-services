import { motion } from 'framer-motion'
import {
  ArrowDown,
  Award,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import type { Service } from '@/data/services'
import { scrollToSection } from '@/utils/scroll'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface HeroProps {
  onSelectService: (service: Service) => void
}

const posterHighlights = [
  '100% No Smell Chemicals*',
  '100% No Harm Approach*',
  'Bayer Company Products*',
  'Free Inspection Across Hyderabad',
]

export default function Hero({ onSelectService }: HeroProps) {
  const { reduceAnimations } = useDeviceCapability()

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduceAnimations ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceAnimations ? 0.2 : 0.45,
      delay: reduceAnimations ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-navy to-[#1A4E8C] text-white"
      aria-labelledby="hero-title"
    >
      {/* Clean subtle geometric accents */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-sky/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-10 sm:py-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* ---------- Left column: Headline, highlights & CTAs ---------- */}
          <div className="text-center lg:col-span-7 lg:text-left">
            {/* Top badges row */}
            <motion.div
              {...fadeUp(0)}
              className="mb-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-brand-navy-dark shadow-badge">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {business.warrantyLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/25 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-brand-sky" aria-hidden="true" />
                Serving All of {business.city}
              </span>
            </motion.div>

            {/* Primary H1 */}
            <motion.h1
              {...fadeUp(0.08)}
              id="hero-title"
              className="text-3xl font-extrabold leading-[1.15] tracking-tight !text-white sm:text-4xl lg:text-5xl"
            >
              Professional Pest Control Services in{' '}
              <span className="text-brand-yellow">{business.city}</span>
            </motion.h1>

            {/* Supporting headline */}
            <motion.p
              {...fadeUp(0.14)}
              className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0"
            >
              Protect Your Home, Family and Workplace with Reliable Pest Control Solutions.{' '}
              <strong className="font-semibold text-brand-sky">
                {business.safetySlogan}.
              </strong>
            </motion.p>

            {/* Key poster bullet highlights */}
            <motion.ul
              {...fadeUp(0.2)}
              className="mx-auto mt-5 grid max-w-xl grid-cols-1 gap-2.5 text-left sm:grid-cols-2 lg:mx-0"
            >
              {posterHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Main CTAs */}
            <motion.div
              {...fadeUp(0.26)}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#enquiry')}
                className="btn-yellow px-7 py-3.5 text-base"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>Get Free Inspection</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <WhatsAppLink
                label="WhatsApp Us"
                trackingSource="hero"
                className="px-7 py-3.5 text-base ring-1 ring-white/25"
              />
            </motion.div>

            {/* Trust line */}
            <motion.p
              {...fadeUp(0.32)}
              className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-white/75 lg:justify-start"
            >
              <span className="inline-flex items-center gap-1">
                <Award className="h-3.5 w-3.5 text-brand-yellow" aria-hidden="true" />
                Experienced Service Team
              </span>
              <span>•</span>
              <span>Residential &amp; Commercial</span>
              <span>•</span>
              <span className="italic">*As represented by the business</span>
            </motion.p>
          </div>

          {/* ---------- Right column: Clean technician photo & floating badges ---------- */}
          <motion.div
            {...fadeUp(0.18)}
            className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-2xl ring-1 ring-white/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-light">
                <img
                  src="/images/about-inspection.jpg"
                  alt="Professional pest control specialist inspecting a clean modern kitchen in Hyderabad"
                  width={800}
                  height={600}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-navy-dark/80 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-yellow">
                      {business.safetySlogan}
                    </p>
                    <p className="text-sm font-semibold">Safe, Clean &amp; Healthy Spaces</p>
                  </div>
                  <span className="rounded-lg bg-brand-green px-2.5 py-1 text-xs font-bold text-white shadow">
                    Free Visit*
                  </span>
                </div>
              </div>
            </div>

            {/* Prominent golden 100 Days Warranty floating seal */}
            <div className="absolute -right-2 -top-3 hidden rounded-2xl bg-brand-yellow px-4 py-3 text-center text-brand-navy-dark shadow-badge ring-4 ring-white sm:block">
              <p className="text-2xl font-extrabold leading-none">100</p>
              <p className="text-[11px] font-extrabold uppercase tracking-wider">Days</p>
              <p className="text-[10px] font-bold uppercase tracking-wider">Warranty</p>
            </div>
          </motion.div>
        </div>

        {/* ---------- Interactive Quick Service Buttons ---------- */}
        <motion.div
          {...fadeUp(0.36)}
          className="mt-8 border-t border-white/15 pt-5"
        >
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-widest text-brand-sky lg:text-left">
            Tap a service to view details &amp; prices:
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="group flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-left text-xs font-semibold text-white ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-brand-yellow hover:text-brand-navy-dark hover:ring-brand-yellow sm:text-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-brand-yellow transition-colors group-hover:bg-brand-navy group-hover:text-brand-yellow">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-tight">{service.name}</span>
                </button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
