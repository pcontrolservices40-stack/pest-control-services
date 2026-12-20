import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, ShieldCheck, Sparkles, X } from 'lucide-react'
import type { Service } from '@/data/services'
import { getServiceWhatsAppLink } from '@/utils/whatsapp'
import { trackConversion } from '@/utils/analytics'
import { WhatsAppIcon } from '@/components/WhatsAppButton'

interface ServiceDetailModalProps {
  service: Service | null
  onClose: () => void
  onEnquire: (serviceName: string) => void
}

export default function ServiceDetailModal({
  service,
  onClose,
  onEnquire,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return
    trackConversion('service_view', { service: service.name })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-navy-dark/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Dialog panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* Header image banner */}
            <div className="relative h-48 shrink-0 overflow-hidden bg-brand-navy sm:h-56">
              <img
                src={service.image}
                alt={`${service.name} treatment in Hyderabad`}
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy-dark/40 to-transparent"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-brand-navy shadow-md transition hover:bg-brand-yellow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="warranty-badge mb-2">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    100 Days Warranty
                  </span>
                  <h3 id="service-modal-title" className="text-2xl font-extrabold !text-white sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="text-sm font-medium text-brand-sky">{service.tagline}</p>
                </div>

                {service.startingPrice && (
                  <div className="rounded-xl bg-white/95 px-4 py-2 text-right shadow-md">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      Starts From
                    </p>
                    <p className="text-xl font-extrabold text-brand-green">
                      {service.startingPrice}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{service.intro}</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {/* Common Problems */}
                <div className="rounded-2xl bg-brand-light p-4 ring-1 ring-brand-navy/10">
                  <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-brand-navy">
                    <AlertCircle className="h-4 w-4 text-brand-green" aria-hidden="true" />
                    Common Pest Problems
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {service.commonProblems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Treatment Overview */}
                <div className="rounded-2xl bg-brand-light p-4 ring-1 ring-brand-navy/10">
                  <h4 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-brand-navy">
                    <Sparkles className="h-4 w-4 text-brand-sky" aria-hidden="true" />
                    Treatment Overview
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {service.treatmentOverview.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-5 rounded-2xl border border-brand-green/20 bg-brand-green/5 p-4">
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-brand-green">
                  Key Benefits
                </h4>
                <ul className="mt-3 grid gap-2 text-sm text-brand-navy sm:grid-cols-2">
                  {service.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-medium">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer actions */}
            <div className="grid shrink-0 gap-3 border-t border-brand-navy/10 bg-brand-light px-5 py-4 sm:grid-cols-2 sm:px-7">
              <button
                type="button"
                onClick={() => {
                  const name = service.name
                  onClose()
                  onEnquire(name)
                }}
                className="btn-primary w-full"
              >
                Get Free Inspection & Quote
              </button>

              <a
                href={getServiceWhatsAppLink(service.name)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion('whatsapp_click', {
                    source: 'service_modal',
                    service: service.name,
                  })
                }
                className="btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp About {service.name}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
