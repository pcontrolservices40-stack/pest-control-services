import { Phone } from 'lucide-react'
import { business } from '@/config/business'
import { getPhoneLink } from '@/utils/whatsapp'
import { trackConversion } from '@/utils/analytics'

interface CallButtonProps {
  label?: string
  variant?: 'solid' | 'outline' | 'light' | 'yellow'
  fullWidth?: boolean
  className?: string
  trackingSource?: string
}

export default function CallButton({
  label,
  variant = 'solid',
  fullWidth = false,
  className = '',
  trackingSource = 'button',
}: CallButtonProps) {
  const styles = {
    solid: 'btn-call',
    outline: 'btn-outline',
    light:
      'btn bg-white text-brand-navy shadow-card hover:bg-brand-light hover:-translate-y-0.5',
    yellow: 'btn-yellow',
  }

  const text = label ?? 'Call Now'

  return (
    <a
      href={getPhoneLink()}
      onClick={() => trackConversion('call_click', { source: trackingSource })}
      className={`${styles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      aria-label={`Call ${business.name} at ${business.phoneDisplay}`}
    >
      <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
      <span>{text}</span>
    </a>
  )
}
