import { MapPin, PhoneCall } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import CallButton from '@/components/CallButton'

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="section-padding bg-brand-light"
      aria-labelledby="service-areas-title"
    >
      <div className="container-page">
        <SectionHeading
          id="service-areas-title"
          eyebrow="Service Coverage"
          title="Pest Control Services Across"
          highlight={business.city}
          description={`We serve residential and commercial customers across ${business.city}. Our office is located at ${business.addressShort}, with mobile service visits across nearby and wider city localities.`}
        />

        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-card ring-1 ring-brand-navy/10 sm:p-8">
          <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {business.serviceAreas.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-2 text-xs font-semibold text-brand-navy ring-1 ring-brand-navy/10 transition hover:bg-brand-navy hover:text-white sm:text-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-brand-navy px-6 py-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3 text-white">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy-dark sm:flex">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold !text-white sm:text-lg">
                  Contact Us to Check Service Availability in Your Area
                </h3>
                <p className="text-xs text-white/75 sm:text-sm">
                  Share your area name on WhatsApp or call us for same-day or scheduled slots.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
              <WhatsAppLink label="Check on WhatsApp" trackingSource="service_areas" />
              <CallButton variant="yellow" label="Call Now" trackingSource="service_areas" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
