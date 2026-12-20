import { motion } from 'framer-motion'
import { business } from '@/config/business'
import { services } from '@/data/services'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

export default function Services() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="services"
      className="section-padding bg-brand-light"
      aria-labelledby="services-title"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Services"
          title="Pest Control Services for"
          highlight="Your Home"
          description={`Choose the pest problem you are facing. Tap the WhatsApp button on any card to enquire about that service in ${business.city}.`}
        />

        {/* One card per service, built from src/data/services.ts */}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <li key={service.id} className="flex">
              <ServiceCard service={service} index={index} />
            </li>
          ))}
        </ul>

        {/* Help for visitors who are not sure which service they need */}
        <motion.div
          className="mt-12 rounded-3xl bg-brand-navy p-6 text-center sm:p-10"
          initial={{ opacity: 0, y: reduceAnimations ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceAnimations ? 0.2 : 0.6, ease: 'easeOut' }}
        >
          <h3 className="text-2xl font-bold !text-white sm:text-3xl">
            Not sure which service you need?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Tell us what you are seeing at home and we will guide you.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppLink label="Ask on WhatsApp" />
            <CallButton variant="light" label="Call Now" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}