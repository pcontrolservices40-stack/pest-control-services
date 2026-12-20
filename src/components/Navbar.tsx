import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShieldCheck, X } from 'lucide-react'
import { business } from '@/config/business'
import { scrollToSection } from '@/utils/scroll'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string, fromMobile = false) => {
    e.preventDefault()
    if (fromMobile) {
      setIsOpen(false)
      // Wait briefly for the mobile drawer collapse so scroll position is exact
      window.setTimeout(() => scrollToSection(href), 180)
    } else {
      scrollToSection(href)
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? 'shadow-soft border-b border-brand-navy/10' : 'border-b border-brand-navy/5'
      }`}
    >
      {/* Slim trust bar */}
      <div className="bg-brand-navy-dark py-1.5 text-center text-[11px] font-semibold text-white/95 sm:text-xs">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5">
          <span className="inline-flex items-center gap-1 font-bold text-brand-yellow">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {business.warrantyLabel} on All Services
          </span>
          <span className="hidden text-white/40 sm:inline">|</span>
          <span className="hidden sm:inline">{business.safetySlogan}</span>
          <span className="hidden text-white/40 md:inline">|</span>
          <span className="hidden md:inline">Free Inspection Across {business.city}</span>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        className="container-page flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]"
        aria-label="Main navigation"
      >
        {/* Logo + Brand Name */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg"
          aria-label={`${business.name} - Home`}
        >
          <img
            src="/logo.png"
            alt={`${business.name} logo`}
            width={52}
            height={52}
            className="h-11 w-11 object-contain sm:h-12 sm:w-12"
          />
          <div className="leading-tight">
            <p className="font-heading text-sm font-extrabold tracking-tight text-brand-navy sm:text-base">
              Hyderabads
            </p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-green sm:text-xs">
              Pest Control
            </p>
          </div>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-navy transition hover:bg-brand-light hover:text-brand-green"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA buttons */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <CallButton
            label="Call Now"
            trackingSource="navbar"
            className="!rounded-xl !px-4 !py-2.5 !text-sm"
          />
          <WhatsAppLink
            label="WhatsApp Us"
            trackingSource="navbar"
            className="!rounded-xl !px-4 !py-2.5 !text-sm"
          />
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-navy/15 text-brand-navy transition hover:bg-brand-light xl:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile & tablet collapsible menu */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-brand-navy/10 bg-white shadow-lg xl:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, true)}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-brand-navy transition hover:bg-brand-light hover:text-brand-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

              <li className="mt-3 grid gap-2.5 border-t border-brand-navy/10 pt-3 sm:grid-cols-2 lg:hidden">
                <CallButton label="Call Now" fullWidth trackingSource="mobile_menu" />
                <WhatsAppLink label="WhatsApp Us" fullWidth trackingSource="mobile_menu" />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
