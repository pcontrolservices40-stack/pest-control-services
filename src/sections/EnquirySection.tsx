import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Send,
} from 'lucide-react'
import { business } from '@/config/business'
import { serviceDropdownOptions } from '@/data/services'
import { buildEnquiryWhatsAppMessage, getWhatsAppLink } from '@/utils/whatsapp'
import { trackConversion } from '@/utils/analytics'
import { WhatsAppIcon } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface EnquirySectionProps {
  preselectedService: string
  preselectedProperty: string
}

interface FormValues {
  fullName: string
  mobile: string
  service: string
  propertyType: string
  location: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const fieldClass =
  'w-full rounded-xl border border-brand-navy/20 bg-white px-4 py-3 text-sm text-brand-navy placeholder:text-slate-400 transition focus:border-brand-sky focus:outline-none focus:ring-4 focus:ring-brand-sky/25 sm:text-base'

const labelClass = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy'

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

export default function EnquirySection({
  preselectedService,
  preselectedProperty,
}: EnquirySectionProps) {
  const { reduceAnimations } = useDeviceCapability()

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobile: '',
    service: preselectedService || serviceDropdownOptions[0],
    propertyType: preselectedProperty || '2 BHK',
    location: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null)
  const [popupBlocked, setPopupBlocked] = useState(false)

  // Keep dropdowns synced when a user clicks a service, property or pricing card
  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }))
    }
  }, [preselectedService])

  useEffect(() => {
    if (preselectedProperty) {
      setValues((prev) => ({ ...prev, propertyType: preselectedProperty }))
    }
  }, [preselectedProperty])

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
    if (lastWhatsAppUrl) {
      setLastWhatsAppUrl(null)
      setPopupBlocked(false)
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}

    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }

    const mobile = normalizeIndianMobile(values.mobile)
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (!values.service) {
      next.service = 'Please select the service required.'
    }

    if (!values.propertyType) {
      next.propertyType = 'Please select your property type.'
    }

    if (values.location.trim().length < 2) {
      next.location = 'Please enter your area or locality in Hyderabad.'
    }

    return next
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const cleanMobile = normalizeIndianMobile(values.mobile)
    const waMessage = buildEnquiryWhatsAppMessage({
      ...values,
      mobile: cleanMobile,
    })
    const whatsappUrl = getWhatsAppLink(waMessage)

    trackConversion('enquiry_submit', {
      service: values.service,
      property_type: values.propertyType,
      location: values.location.trim(),
    })
    trackConversion('whatsapp_click', {
      source: 'enquiry_direct_submit',
      service: values.service,
    })

    // Directly open WhatsApp with the pre-filled enquiry message (no intermediate page)
    setLastWhatsAppUrl(whatsappUrl)
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setPopupBlocked(!opened)
  }

  return (
    <section
      id="enquiry"
      className="relative z-10 bg-brand-light py-10 sm:py-12 lg:-mt-6 lg:pb-14 lg:pt-12"
      aria-labelledby="enquiry-title"
    >
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: reduceAnimations ? 0.2 : 0.45, ease: 'easeOut' }}
          className="overflow-hidden rounded-3xl bg-white shadow-elevated ring-1 ring-brand-navy/10"
        >
          {/* Top colored header strip */}
          <div className="flex flex-col items-start justify-between gap-3 bg-gradient-to-r from-brand-navy via-brand-navy to-[#1A4E8C] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <div className="mb-1 flex items-center gap-2 text-brand-yellow">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Quick Enquiry • Fast Response
                </span>
              </div>
              <h2 id="enquiry-title" className="text-xl font-extrabold !text-white sm:text-2xl">
                Get a Free Pest Control Inspection
              </h2>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                Tell us about your pest problem. Our team will help you find the right solution.
              </p>
            </div>

            <span className="warranty-badge shrink-0">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              100 Days Warranty
            </span>
          </div>

          <div className="p-5 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="hero-full-name" className={labelClass}>
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="hero-full-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`${fieldClass} ${errors.fullName ? 'border-red-500 ring-2 ring-red-100' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="hero-mobile" className={labelClass}>
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="hero-mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      value={values.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.mobile)}
                      className={`${fieldClass} ${errors.mobile ? 'border-red-500 ring-2 ring-red-100' : ''}`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label htmlFor="hero-service" className={labelClass}>
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="hero-service"
                      value={values.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      className={fieldClass}
                    >
                      {serviceDropdownOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label htmlFor="hero-property" className={labelClass}>
                      Property Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="hero-property"
                      value={values.propertyType}
                      onChange={(e) => updateField('propertyType', e.target.value)}
                      className={fieldClass}
                    >
                      {business.propertyTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location / Area */}
                  <div>
                    <label htmlFor="hero-location" className={labelClass}>
                      Location / Area <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="hero-location"
                      type="text"
                      autoComplete="address-level2"
                      required
                      value={values.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="e.g. Dammaiguda, Uppal, ECIL"
                      aria-invalid={Boolean(errors.location)}
                      className={`${fieldClass} ${errors.location ? 'border-red-500 ring-2 ring-red-100' : ''}`}
                    />
                    {errors.location && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.location}
                      </p>
                    )}
                  </div>

                  {/* Message (Optional) */}
                  <div>
                    <label htmlFor="hero-message" className={labelClass}>
                      Message <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="hero-message"
                      type="text"
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Brief details about pest issue"
                      className={fieldClass}
                    />
                  </div>
                </div>

                {/* Direct WhatsApp submit row */}
                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-brand-navy/10 pt-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Opens WhatsApp directly with your details pre-filled • Free inspection guidance
                    across {business.city}.
                  </p>

                  <button type="submit" className="btn-whatsapp shrink-0 px-7 py-3.5 text-base font-bold">
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Submit Enquiry on WhatsApp</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {lastWhatsAppUrl && (
                  <div
                    role="status"
                    className={`flex flex-col items-start justify-between gap-2 rounded-xl border px-4 py-3 text-sm sm:flex-row sm:items-center ${
                      popupBlocked
                        ? 'border-brand-yellow bg-brand-yellow/15 text-brand-navy'
                        : 'border-brand-green/25 bg-brand-green/5 text-brand-navy'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                      {popupBlocked
                        ? 'Your browser blocked the WhatsApp pop-up. Tap the link to open WhatsApp directly:'
                        : 'WhatsApp opened with your enquiry details. Did it not open?'}
                    </span>
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-bold text-[#1E9E52] underline underline-offset-4 hover:text-brand-navy"
                    >
                      Open WhatsApp →
                    </a>
                  </div>
                )}
              </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
