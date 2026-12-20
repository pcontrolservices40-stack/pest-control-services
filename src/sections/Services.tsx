import { motion } from 'framer-motion'
import { MousePointerClick } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import type { Service } from '@/data/services'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface ServicesProps {
  onSelectService: (service: Service) => void
  onEnquireService: (serviceName: string) => void
}

export default function Services({ onSelectService, onEnquireService }: ServicesProps) {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="services"
      className="section-padding bg-white"
      aria-labelledby="services-title"
    >
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Our Pest Control Services"
          title="Reliable Solutions for Every"
          highlight="Pest Problem"
          description={`Click any service card below to explore problems, treatment overview and benefits — or request a quick quote in ${business.city}.`}
        />

        <div className="mb-6 flex items-center justify-center gap-2 text-xs font-semibold text-brand-navy/80 sm:text-sm">
          <MousePointerClick className="h-4 w-4 text-brand-green" aria-hidden="true" />
          <span>Click any card or “Learn More” to view full treatment details</span>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => (
            <li key={service.id} className="flex">
              <ServiceCard
                service={service}
                index={index}
                onLearnMore={onSelectService}
                onEnquire={onEnquireService}
              />
            </li>
          ))}
        </ul>

        {/* Help strip for undecided visitors */}
        <motion.div
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-navy to-[#1A4E8C] p-6 text-center shadow-elevated sm:p-8 lg:flex-row lg:text-left"
          initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceAnimations ? 0.2 : 0.45, ease: 'easeOut' }}
        >
          <div>
            <h3 className="text-xl font-extrabold !text-white sm:text-2xl">
              Not sure which pest control service you need?
            </h3>
            <p className="mt-1.5 text-sm text-white/80 sm:text-base">
              Tell us what you are noticing at home or office — we will guide you with a free
              inspection plan.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppLink label="Ask on WhatsApp" trackingSource="services_banner" />
            <CallButton variant="yellow" label="Call Now" trackingSource="services_banner" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
