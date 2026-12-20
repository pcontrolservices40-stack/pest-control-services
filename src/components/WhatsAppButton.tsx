import { Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { business } from '@/config/business'
import { getPhoneLink, getWhatsAppLink } from '@/utils/whatsapp'
import { trackConversion } from '@/utils/analytics'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.43z" />
    </svg>
  )
}

interface WhatsAppLinkProps {
  message?: string
  label?: string
  className?: string
  fullWidth?: boolean
  trackingSource?: string
}

export function WhatsAppLink({
  message,
  label = 'WhatsApp Us',
  className = '',
  fullWidth = false,
  trackingSource = 'button',
}: WhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversion('whatsapp_click', { source: trackingSource })}
      className={`btn-whatsapp ${fullWidth ? 'w-full' : ''} ${className}`}
      aria-label={`${label} (opens WhatsApp)`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
      <span>{label}</span>
    </a>
  )
}

/**
 * Floating Call + WhatsApp quick actions.
 * Compact and cleanly positioned so they never block page navigation or content.
 */
export default function WhatsAppButton() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <>
      {/* Desktop & tablet floating buttons (bottom-right) */}
      <div
        className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-3 sm:flex"
        aria-label="Quick contact actions"
      >
        <motion.a
          href={getPhoneLink()}
          onClick={() => trackConversion('call_click', { source: 'floating_desktop' })}
          aria-label={`Call ${business.name} now`}
          className="group flex items-center gap-2.5 rounded-full bg-brand-navy px-4 py-3 text-sm font-semibold text-white shadow-elevated ring-2 ring-white transition hover:bg-brand-navy-dark"
          whileHover={reduceAnimations ? undefined : { scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Phone className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
          <span>Call Now</span>
        </motion.a>

        <motion.a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { source: 'floating_desktop' })}
          aria-label="Chat with us on WhatsApp (opens WhatsApp)"
          className="relative flex items-center gap-2.5 rounded-full bg-[#1E9E52] px-4 py-3 text-sm font-semibold text-white shadow-elevated ring-2 ring-white transition hover:bg-[#168242]"
          whileHover={reduceAnimations ? undefined : { scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {!reduceAnimations && (
            <span
              className="pointer-events-none absolute inset-0 animate-pulse-ring rounded-full bg-[#1E9E52]"
              aria-hidden="true"
            />
          )}
          <WhatsAppIcon className="relative h-5 w-5" />
          <span className="relative">WhatsApp Us</span>
        </motion.a>
      </div>

      {/* Mobile sticky bottom action bar (Call + WhatsApp) */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-navy/10 bg-white/95 px-3 py-2.5 shadow-[0_-6px_24px_rgba(18,59,112,0.12)] backdrop-blur sm:hidden"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
        aria-label="Quick mobile contact bar"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={getPhoneLink()}
            onClick={() => trackConversion('call_click', { source: 'floating_mobile_bar' })}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
            aria-label={`Call ${business.name}`}
          >
            <Phone className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('whatsapp_click', { source: 'floating_mobile_bar' })}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#1E9E52] px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.98]"
            aria-label="WhatsApp Us (opens WhatsApp)"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  )
}
