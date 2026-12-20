import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import type { Service } from '@/data/services'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface ServiceCardProps {
  service: Service
  index?: number
  onLearnMore: (service: Service) => void
  onEnquire: (serviceName: string) => void
}

export default function ServiceCard({
  service,
  index = 0,
  onLearnMore,
  onEnquire,
}: ServiceCardProps) {
  const { reduceAnimations } = useDeviceCapability()
  const [imageFailed, setImageFailed] = useState(false)
  const Icon = service.icon

  return (
    <motion.article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border-t-4 bg-white shadow-card ring-1 ring-brand-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated hover:ring-brand-sky/60 ${service.accentColor}`}
      initial={{ opacity: 0, y: reduceAnimations ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: reduceAnimations ? 0.2 : 0.45,
        delay: reduceAnimations ? 0 : (index % 3) * 0.08,
        ease: 'easeOut',
      }}
    >
      {/* Clickable image area opens Service Details */}
      <button
        type="button"
        onClick={() => onLearnMore(service)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-brand-light text-left focus-visible:ring-inset"
        aria-label={`View details for ${service.name}`}
      >
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy to-brand-green text-white">
            <Icon className="h-20 w-20 opacity-90" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={service.image}
            alt={`${service.name} in Hyderabad - Hyderabads Pest Control`}
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 shadow-sm backdrop-blur ${service.badgeBg}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-navy-dark shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            100 Days Warranty
          </span>
        </div>

        {/* Starting price pill if available */}
        {service.startingPrice && (
          <span className="absolute bottom-3 left-3 rounded-lg bg-brand-navy/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
            Starts from {service.startingPrice}
          </span>
        )}
      </button>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <button
          type="button"
          onClick={() => onLearnMore(service)}
          className="text-left focus:outline-none"
        >
          <h3 className="text-xl font-extrabold text-brand-navy transition-colors group-hover:text-brand-green">
            {service.name}
          </h3>
        </button>

        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-green">
          {service.tagline}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>

        <ul className="mt-4 space-y-1.5">
          {service.highlights.map((point) => (
            <li key={point} className="flex items-center gap-2 text-xs font-medium text-brand-navy sm:text-sm">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Clear dual interactive buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-brand-navy/15 bg-brand-light px-3 py-2.5 text-sm font-bold text-brand-navy transition hover:border-brand-navy hover:bg-white"
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onEnquire(service.name)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-navy px-3 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-green"
          >
            <span>Get Enquiry</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
