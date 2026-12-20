import type { MouseEvent } from 'react'
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import type { Service } from '@/data/services'
import { getPhoneLink } from '@/utils/whatsapp'
import { scrollToSection } from '@/utils/scroll'
import { trackConversion } from '@/utils/analytics'
import { WhatsAppLink } from '@/components/WhatsAppButton'

interface FooterProps {
  onSelectService: (service: Service) => void
}

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Free Inspection', href: '#enquiry' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Footer({ onSelectService }: FooterProps) {
  const year = new Date().getFullYear()

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollToSection(href)
  }

  return (
    <footer className="bg-brand-navy-dark text-white/80">
      {/* Closing brand slogan strip */}
      <div className="border-b border-white/10 bg-brand-navy">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy-dark sm:flex">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-heading text-sm font-bold text-white sm:text-base">
              {business.closingSlogan}
            </p>
          </div>
          <span className="warranty-badge shrink-0">{business.warrantyLabel}</span>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white p-3">
            <img
              src="/logo.png"
              alt={`${business.name} logo`}
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 object-contain"
            />
            <div className="pr-2 leading-tight">
              <p className="font-heading text-sm font-extrabold text-brand-navy">Hyderabads</p>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                Pest Control
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm font-semibold text-white">{business.tagline}</p>
          <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
            Professional residential and commercial pest control solutions across {business.city}.
            {` ${business.safetySlogan}.`}
          </p>

          <WhatsAppLink
            className="mt-5"
            label="Chat on WhatsApp"
            trackingSource="footer"
          />
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer quick links">
          <h2 className="mb-4 text-base font-extrabold uppercase tracking-wider !text-white">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="transition hover:text-brand-yellow"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h2 className="mb-4 text-base font-extrabold uppercase tracking-wider !text-white">
            Pest Control Services
          </h2>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="text-left transition hover:text-brand-yellow"
                >
                  {service.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="mb-4 text-base font-extrabold uppercase tracking-wider !text-white">
            Contact Info
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <a
                href={getPhoneLink()}
                onClick={() => trackConversion('call_click', { source: 'footer' })}
                className="font-semibold text-white transition hover:text-brand-yellow"
              >
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <a
                href={`mailto:${business.email}`}
                className="break-all transition hover:text-brand-yellow"
              >
                {business.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <address className="not-italic">
                {business.addressShort}, {business.city}, {business.state}
              </address>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
              <div>
                {business.timings.map((t) => (
                  <p key={t.days}>
                    {t.days}: {t.hours}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-white/65 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <p>
            Pest Control Services in {business.city}, {business.state}, {business.country}.
          </p>
        </div>
      </div>

      {/* Bottom spacer on phones so sticky Call/WhatsApp bar never overlaps footer text */}
      <div className="h-[4.75rem] sm:hidden" aria-hidden="true" />
    </footer>
  )
}
