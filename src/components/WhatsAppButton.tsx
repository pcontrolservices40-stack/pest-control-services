import { motion } from 'framer-motion'
import { getWhatsAppLink } from '@/utils/whatsapp'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

/* ------------------------------------------------------------------
   WhatsApp logo as an inline SVG (no extra download needed)
------------------------------------------------------------------- */
export function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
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

/* ------------------------------------------------------------------
   1) WhatsAppLink - a normal button you can place anywhere.
   Used on service cards, pricing, hero and contact.

   Examples:
     <WhatsAppLink />                                  (general message)
     <WhatsAppLink message="Hello..." label="Enquire" />
------------------------------------------------------------------- */
interface WhatsAppLinkProps {
  message?: string      // leave empty to use the default message from business.ts
  label?: string
  className?: string
  fullWidth?: boolean
}

export function WhatsAppLink({
  message,
  label = 'Chat on WhatsApp',
  className = '',
  fullWidth = false,
}: WhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-whatsapp ${fullWidth ? 'w-full' : ''} ${className}`}
      aria-label={`${label} (opens WhatsApp)`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>{label}</span>
    </a>
  )
}

/* ------------------------------------------------------------------
   2) WhatsAppButton - the floating button (default export).
   Sits in the bottom-right corner and stays visible while scrolling.
------------------------------------------------------------------- */
export default function WhatsAppButton() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <motion.a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens WhatsApp)"
      className="group fixed z-50 flex items-center gap-3"
      style={{
        right: 'max(1rem, env(safe-area-inset-right))',
        bottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      initial={{ opacity: 0, scale: reduceAnimations ? 1 : 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: reduceAnimations ? 0 : 1, duration: 0.4, ease: 'easeOut' }}
      whileHover={reduceAnimations ? undefined : { scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Text label: desktop only, so it never covers content on phones */}
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-navy shadow-soft ring-1 ring-brand-navy/10 md:block">
        Chat on WhatsApp
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft sm:h-16 sm:w-16">
        {/* Pulsing ring to draw attention (switched off when motion is reduced) */}
        {!reduceAnimations && (
          <span
            className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]"
            aria-hidden="true"
          />
        )}
        <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      </span>
    </motion.a>
  )
}