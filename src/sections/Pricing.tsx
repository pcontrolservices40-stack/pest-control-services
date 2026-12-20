import { motion } from 'framer-motion'
import {
  formatPrice,
  homeSizes,
  pricingCategories,
  pricingDisclaimer,
} from '@/data/pricing'
import { getPricingWhatsAppLink } from '@/utils/whatsapp'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

export default function Pricing() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="pricing"
      className="section-padding bg-brand-light"
      aria-labelledby="pricing-title"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing Plans"
          title="Pricing by"
          highlight="Home Size"
          description="Pick your service and your home size. Tap any row to ask about that price on WhatsApp."
        />

        {/* One card per service, built from src/data/pricing.ts */}
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {pricingCategories.map((category, index) => (
            <motion.li
              key={category.id}
              className="card flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.5,
                delay: reduceAnimations ? 0 : (index % 4) * 0.1,
                ease: 'easeOut',
              }}
              whileHover={reduceAnimations ? undefined : { y: -6 }}
            >
              {/* Card header */}
              <div className="bg-brand-navy px-6 py-5">
                <h3 className="text-xl font-bold !text-white">{category.serviceName}</h3>
                {category.note && <p className="mt-1 text-sm text-white/75">{category.note}</p>}
              </div>

              {/* Prices by home size */}
              <ul className="flex-1 divide-y divide-brand-navy/10 px-4 py-2">
                {homeSizes.map((size) => {
                  const price = category.prices[size]
                  const hasPrice = price !== null

                  return (
                    <li key={size}>
                      <a
                        href={getPricingWhatsAppLink(category.serviceName, size)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${category.serviceName} price for ${size} on WhatsApp (opens WhatsApp)`}
                        className="group flex items-center justify-between gap-3 rounded-xl px-2 py-4 transition hover:bg-brand-light"
                      >
                        <span className="font-semibold text-brand-navy">{size}</span>

                        <span className="flex items-center gap-3">
                          <span
                            className={
                              hasPrice
                                ? 'text-lg font-extrabold text-brand-green'
                                : 'text-sm font-semibold text-slate-500'
                            }
                          >
                            {formatPrice(price)}
                          </span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition group-hover:scale-110">
                            <WhatsAppIcon className="h-5 w-5" />
                          </span>
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </motion.li>
          ))}
        </ul>

        {/* Disclaimer and buttons */}
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-sm text-slate-600 sm:text-base">{pricingDisclaimer}</p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppLink label="Ask for a Quote on WhatsApp" />
            <CallButton variant="outline" label="Call Now" />
          </div>
        </div>
      </div>
    </section>
  )
}