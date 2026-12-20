import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

const aboutHighlights = [
  'Residential flats, villas, duplex houses & commercial spaces',
  'Focused on customer satisfaction & cleaner, healthier spaces',
  'Using quality Bayer products as represented by our business',
  'No-smell chemical options & careful application practices',
  'Clear pre- and post-treatment guidance from our service team',
  'Backed by our 100 Days Warranty on all services',
]

export default function About() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="about"
      className="section-padding scroll-mt-20 bg-white"
      aria-labelledby="about-title"
    >
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ---------- Left visual side ---------- */}
          <motion.div
            className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none"
            initial={{ opacity: 0, x: reduceAnimations ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduceAnimations ? 0.2 : 0.5, ease: 'easeOut' }}
          >
            <div
              className="absolute -bottom-3 -left-3 h-full w-full rounded-3xl bg-brand-sky/20"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-elevated ring-1 ring-brand-navy/10">
              <img
                src="/images/bedbug.jpg"
                alt="Hyderabads Pest Control specialist inspecting a clean modern home interior"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>

            {/* Bottom floating logo badge */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-light p-3.5 shadow-card ring-1 ring-brand-navy/10 sm:absolute sm:-bottom-5 sm:right-4 sm:mt-0 sm:bg-white">
              <img
                src="/logo.png"
                alt={`${business.name} logo`}
                width={48}
                height={48}
                className="h-11 w-11 rounded-lg object-contain"
              />
              <div>
                <p className="text-sm font-extrabold text-brand-navy">{business.name}</p>
                <p className="text-xs font-semibold text-brand-green">{business.tagline}</p>
              </div>
            </div>
          </motion.div>

          {/* ---------- Right content side ---------- */}
          <div className="lg:col-span-7">
            <SectionHeading
              id="about-title"
              align="left"
              eyebrow="About Us"
              title="Your Trusted Partner for a"
              highlight="Pest-Free Home"
              description={`${business.name} provides professional pest control solutions for residential and commercial properties across ${business.city}. Our focus is on effective pest management, customer satisfaction, and creating cleaner, healthier living and working environments.`}
            />

            <ul className="-mt-4 grid gap-3 sm:grid-cols-2">
              {aboutHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-brand-charcoal"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="warranty-badge py-1.5 text-xs">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {business.warrantyLabel} on All Services
              </span>
              <span className="rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy ring-1 ring-brand-navy/10">
                {business.safetySlogan}
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink label="Chat on WhatsApp" trackingSource="about" />
              <CallButton variant="outline" label="Call Us Now" trackingSource="about" />
            </div>
          </div>
        </div>

        {/* ---------- Configurable Achievement Counters ---------- */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 lg:grid-cols-4">
          {business.stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.4,
                delay: reduceAnimations ? 0 : index * 0.06,
                ease: 'easeOut',
              }}
              className="rounded-2xl bg-brand-light p-5 text-center ring-1 ring-brand-navy/10"
            >
              <p className="font-heading text-2xl font-extrabold text-brand-navy sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-green sm:text-sm">
                {stat.label}
              </p>
              {stat.note && (
                <p className="mt-1 text-[11px] text-slate-500">{stat.note}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
