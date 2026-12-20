import { Phone } from 'lucide-react'
import { business } from '@/config/business'
import { getPhoneLink } from '@/utils/whatsapp'

interface CallButtonProps {
  label?: string          // button text. Leave empty to show the phone number
  variant?: 'solid' | 'outline' | 'light'
  fullWidth?: boolean
  className?: string
}

export default function CallButton({
  label,
  variant = 'solid',
  fullWidth = false,
  className = '',
}: CallButtonProps) {
  const styles = {
    // navy button (from index.css)
    solid: 'btn-call',
    // green outline button (from index.css)
    outline: 'btn-outline',
    // white button for dark backgrounds
    light: 'btn bg-white text-brand-navy shadow-soft hover:bg-brand-light hover:-translate-y-0.5',
  }

  const text = label ?? business.phoneDisplay

  return (
    <a
      href={getPhoneLink()}
      className={`${styles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      aria-label={`Call ${business.name} on ${business.phoneDisplay}`}
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span>{text}</span>
    </a>
  )
}