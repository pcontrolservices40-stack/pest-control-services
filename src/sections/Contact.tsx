import { ArrowUp, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { business } from '@/config/business'
import { getPhoneLink } from '@/utils/whatsapp'
import { scrollToSection } from '@/utils/scroll'
import { trackConversion } from '@/utils/analytics'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'

export default function Contact() {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`

  return (
    <section
      id="contact"
      className="section-padding bg-brand-light"
      aria-labelledby="contact-title"
    >
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact Us"
          title="Get in Touch With"
          highlight={business.name}
          description="Call us, chat on WhatsApp, or visit our office location in Dammaiguda. We are ready to schedule your free inspection across Hyderabad."
        />

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-7">
            <div className="card divide-y divide-brand-navy/10 p-2 sm:p-4">
              <div className="flex items-start gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-yellow">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Call Now
                  </p>
                  <a
                    href={getPhoneLink()}
                    onClick={() => trackConversion('call_click', { source: 'contact_card' })}
                    className="text-lg font-extrabold text-brand-navy transition hover:text-brand-green sm:text-xl"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Office Address
                  </p>
                  <address className="text-sm font-bold not-italic text-brand-navy sm:text-base">
                    {business.addressShort}, {business.city}, {business.state}
                  </address>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-bold text-brand-green underline-offset-4 hover:underline sm:text-sm"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/20 text-brand-navy">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Email</p>
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all text-sm font-bold text-brand-navy transition hover:text-brand-green sm:text-base"
                  >
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/30 text-brand-navy">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Service Hours
                  </p>
                  {business.timings.map((t) => (
                    <p key={t.days} className="text-sm font-bold text-brand-navy sm:text-base">
                      {t.days}: <span className="font-medium text-slate-600">{t.hours}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Action Conversion Box */}
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-navy via-brand-navy to-[#1A4E8C] p-6 text-white shadow-elevated sm:p-8 lg:col-span-5">
            <div>
              <span className="warranty-badge mb-4">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {business.warrantyLabel}
              </span>
              <h3 className="text-2xl font-extrabold !text-white">
                Ready for a Pest-Free Space?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Contact our team today for a free inspection, transparent quotation, and no-smell
                treatment tailored to your home or workplace.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <WhatsAppLink
                label="WhatsApp Us Now"
                fullWidth
                trackingSource="contact_box"
              />
              <CallButton
                variant="yellow"
                label={`Call ${business.phoneDisplay}`}
                fullWidth
                trackingSource="contact_box"
              />
              <button
                type="button"
                onClick={() => scrollToSection('#enquiry')}
                className="btn-outline-light w-full"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                <span>Fill Free Inspection Form</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
