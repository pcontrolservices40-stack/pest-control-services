import { motion } from 'framer-motion'
import { Award, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

const iconMap = {
  gst: FileCheck2,
  'skill-india': Award,
  labour: ShieldCheck,
} as const

export default function Credentials() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="credentials"
      className="section-padding bg-brand-light"
      aria-labelledby="credentials-title"
    >
      <div className="container-page">
        <SectionHeading
          id="credentials-title"
          eyebrow="Business Credentials"
          title="Our Certifications and"
          highlight="Credentials"
          description="Official registrations and certifications highlighted by the business for customer confidence and transparent service."
        />

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {business.credentials.map((cred, index) => {
            const Icon = iconMap[cred.id as keyof typeof iconMap] ?? FileCheck2
            return (
              <motion.div
                key={cred.id}
                initial={{ opacity: 0, y: reduceAnimations ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: reduceAnimations ? 0.2 : 0.4,
                  delay: reduceAnimations ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
                className="relative overflow-hidden rounded-2xl border-2 border-brand-navy/15 bg-white p-6 text-center shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-green/50 hover:shadow-soft"
              >
                {/* Top certificate-style accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-navy via-brand-sky to-brand-green"
                  aria-hidden="true"
                />

                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-navy ring-1 ring-brand-navy/10">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>

                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-green">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {cred.subtitle}
                </div>

                <h3 className="mt-3 text-xl font-extrabold text-brand-navy">{cred.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cred.description}</p>
              </motion.div>
            )
          })}
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          Credential documents are maintained by the business and can be requested during booking.
          No third-party seals or unverified numbers are displayed.
        </p>
      </div>
    </section>
  )
}
