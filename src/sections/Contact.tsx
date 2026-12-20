import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import { homeSizes } from '@/data/pricing'
import { getPhoneLink, getWhatsAppLink } from '@/utils/whatsapp'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppIcon, WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

const inputClass =
  'w-full rounded-xl border border-brand-navy/15 bg-white px-4 py-3 text-base text-brand-navy placeholder:text-slate-400 focus:border-brand-green'

export default function Contact() {
  const { reduceAnimations } = useDeviceCapability()

  const [name, setName] = useState('')
  const [service, setService] = useState(services[0].name)
  const [homeSize, setHomeSize] = useState<string>(homeSizes[0])
  const [area, setArea] = useState('')

  // No server needed: this builds a WhatsApp message from the form
  // and opens WhatsApp with it already typed.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const place = area.trim() || business.city
    const message = `Hello, my name is ${name.trim()}. I am interested in ${service} for a ${homeSize} home in ${place}. Please share the details.`

    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: reduceAnimations ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: {
      duration: reduceAnimations ? 0.2 : 0.6,
      delay: reduceAnimations ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  return (
    <section id="contact" className="section-padding bg-white" aria-labelledby="contact-title">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact Us"
          title="Get in Touch for a"
          highlight="Pest-Free Home"
          description="Call us, message us on WhatsApp, or fill in the short form. It opens WhatsApp with your details ready to send."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* ---------- Left: contact details ---------- */}
          <motion.div {...fadeIn(0)} className="space-y-4">
            {/* Big quick-action buttons */}
            <div className="grid gap-3 sm:grid-cols-2">
              <WhatsAppLink label="Chat on WhatsApp" fullWidth />
              <CallButton fullWidth label="Call Now" />
            </div>

            <ul className="card divide-y divide-brand-navy/10 p-2 sm:p-3">
              <li className="flex gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-green">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Phone</p>
                  <a
                    href={getPhoneLink()}
                    className="text-lg font-bold text-brand-navy transition hover:text-brand-green"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-green">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-500">Email</p>
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all text-lg font-bold text-brand-navy transition hover:text-brand-green"
                  >
                    {business.email}
                  </a>
                </div>
              </li>

              <li className="flex gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-green">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Address</p>
                  <address className="font-semibold not-italic text-brand-navy">{business.address}</address>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-brand-green underline-offset-4 hover:underline"
                  >
                    Get directions
                  </a>
                </div>
              </li>

              <li className="flex gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-green">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Timings</p>
                  {business.timings.map((t) => (
                    <p key={t.days} className="font-semibold text-brand-navy">
                      {t.days}: <span className="font-medium text-slate-600">{t.hours}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </motion.div>

          {/* ---------- Right: WhatsApp enquiry form ---------- */}
          <motion.div {...fadeIn(0.15)} className="card h-fit bg-brand-light p-6 sm:p-8">
            <h3 className="text-2xl font-bold">Quick Enquiry</h3>
            <p className="mt-2 text-slate-600">
              Fill in these details and tap the button. WhatsApp opens with your message ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="enquiry-name" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                  Your name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="enquiry-service" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                  Service needed
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-size" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                    Home size
                  </label>
                  <select
                    id="enquiry-size"
                    value={homeSize}
                    onChange={(e) => setHomeSize(e.target.value)}
                    className={inputClass}
                  >
                    {homeSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-area" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                    Your area
                  </label>
                  <input
                    id="enquiry-area"
                    type="text"
                    autoComplete="address-level2"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={`e.g. Kukatpally`}
                    className={inputClass}
                  />
                </div>
              </div>

              <button type="submit" className="btn-whatsapp w-full">
                <WhatsAppIcon className="h-5 w-5" />
                <span>Send Enquiry on WhatsApp</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-center text-xs text-slate-500">
                Nothing is stored on this website. Your details go only into the WhatsApp message you send.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}