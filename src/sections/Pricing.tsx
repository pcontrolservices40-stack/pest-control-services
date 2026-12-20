import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { pricingCategories, pricingDisclaimer } from '@/data/pricing'
import { getPricingWhatsAppLink } from '@/utils/whatsapp'
import { trackConversion } from '@/utils/analytics'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface PricingProps {
  onEnquire: (serviceName: string, propertyType?: string) => void
}

export default function Pricing({ onEnquire }: PricingProps) {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="pricing"
      className="section-padding bg-white"
      aria-labelledby="pricing-title"
    >
      <div className="container-page">
        <SectionHeading
          id="pricing-title"
          eyebrow="Transparent Starting Prices"
          title="Our Service"
          highlight="Prices"
          description="Indicative starting prices based on property size. Tap any row to confirm on WhatsApp or click Enquire Now to book a free inspection."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {pricingCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.4,
                delay: reduceAnimations ? 0 : index * 0.06,
                ease: 'easeOut',
              }}
              className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated ${
                category.featured
                  ? 'ring-2 ring-brand-yellow'
                  : 'ring-1 ring-brand-navy/15'
              }`}
            >
              {/* Header */}
              <div
                className={`px-5 py-5 ${
                  category.featured
                    ? 'bg-gradient-to-br from-brand-navy to-[#1A4E8C]'
                    : 'bg-brand-navy'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold !text-white">{category.serviceName}</h3>
                  {category.featured && (
                    <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-brand-navy-dark">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-white/80">{category.subtitle}</p>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                {category.tiers ? (
                  <ul className="divide-y divide-brand-navy/10">
                    {category.tiers.map((tier) => (
                      <li key={tier.label}>
                        <div className="flex items-center justify-between gap-2 py-3">
                          <span className="text-sm font-bold text-brand-navy">{tier.label}</span>
                          <div className="flex items-center gap-2.5">
                            <span className="text-lg font-extrabold text-brand-green">
                              {tier.price}
                            </span>
                            <a
                              href={getPricingWhatsAppLink(category.serviceName, tier.label)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackConversion('pricing_enquire', {
                                  service: category.serviceName,
                                  property: tier.label,
                                })
                              }
                              aria-label={`Ask about ${category.serviceName} for ${tier.label} on WhatsApp`}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E9E52]/15 text-[#1E9E52] transition hover:bg-[#1E9E52] hover:text-white"
                            >
                              <WhatsAppIcon className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-brand-light px-4 py-8 text-center">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-navy/70">
                      Starts From
                    </p>
                    <p className="mt-1 font-heading text-4xl font-extrabold text-brand-green">
                      {category.startingFrom}
                    </p>
                    {category.note && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">{category.note}</p>
                    )}
                  </div>
                )}

                <div className="mt-auto pt-5">
                  <div className="mb-3 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-brand-navy">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                    100 Days Warranty Included
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      trackConversion('pricing_enquire', { service: category.serviceName })
                      onEnquire(category.serviceName)
                    }}
                    className={`w-full ${category.featured ? 'btn-yellow' : 'btn-primary'}`}
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ants & Lizards custom quote note */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-sky/40 bg-brand-light px-6 py-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-semibold text-brand-navy">
            Looking for <span className="text-brand-green">Ants Control</span> or{' '}
            <span className="text-brand-green">Lizards Control</span> pricing? Contact us for a
            quick custom quote based on your property size.
          </p>
          <button
            type="button"
            onClick={() => onEnquire('Ants Control')}
            className="btn-outline shrink-0 py-2.5 text-sm"
          >
            Request Quote
          </button>
        </div>

        {/* Disclaimer + actions */}
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{pricingDisclaimer}</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppLink label="Get Exact Quote on WhatsApp" trackingSource="pricing_footer" />
            <CallButton variant="outline" label="Call for Quote" trackingSource="pricing_footer" />
          </div>
        </div>
      </div>
    </section>
  )
}
