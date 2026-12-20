import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import { getPhoneLink } from '@/utils/whatsapp'
import { WhatsAppLink } from '@/components/WhatsAppButton'

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

// Social icons. A link is shown only if you filled it in business.ts
const socialItems: { key: keyof typeof business.social; label: string; icon: LucideIcon }[] = [
  { key: 'facebook', label: 'Facebook', icon: Facebook },
  { key: 'instagram', label: 'Instagram', icon: Instagram },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'twitter', label: 'Twitter', icon: Twitter },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const activeSocials = socialItems.filter((item) => business.social[item.key])

  return (
    <footer className="bg-brand-navy text-white/80">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <img
              src="/logo.png"
              alt={`${business.name} logo`}
              width={160}
              height={64}
              loading="lazy"
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="mt-4 font-semibold text-white">{business.tagline}</p>
          <p className="mt-2 text-sm">
            Pest control for homes in {business.city}. Call or WhatsApp us for details.
          </p>

          {activeSocials.length > 0 && (
            <ul className="mt-5 flex gap-3">
              {activeSocials.map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={business.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${business.name} on ${label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-lime hover:text-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h2 className="mb-4 text-lg font-bold !text-white">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-brand-lime">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h2 className="mb-4 text-lg font-bold !text-white">Our Services</h2>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <a href="#services" className="transition hover:text-brand-lime">
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="mb-4 text-lg font-bold !text-white">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" aria-hidden="true" />
              <a href={getPhoneLink()} className="transition hover:text-brand-lime">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" aria-hidden="true" />
              <a href={`mailto:${business.email}`} className="break-all transition hover:text-brand-lime">
                {business.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" aria-hidden="true" />
              <address className="not-italic">{business.address}</address>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" aria-hidden="true" />
              <div>
                {business.timings.map((t) => (
                  <p key={t.days}>
                    {t.days}: {t.hours}
                  </p>
                ))}
              </div>
            </li>
          </ul>

          <WhatsAppLink className="mt-5" label="Chat on WhatsApp" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-center text-sm sm:flex-row sm:text-left">
          <p>
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <p>Pest control services in {business.city}, {business.state}.</p>
        </div>
      </div>

      {/* Extra space so the floating WhatsApp button never covers the last line on phones */}
      <div className="h-16 sm:hidden" aria-hidden="true" />
    </footer>
  )
}