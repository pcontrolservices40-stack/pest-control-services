import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Phone,
  ShieldCheck,
  Send,
} from 'lucide-react'
import { business } from '@/config/business'
import { serviceDropdownOptions } from '@/data/services'
import { buildEnquiryWhatsAppMessage, getPhoneLink, getWhatsAppLink } from '@/utils/whatsapp'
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
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null)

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

    trackConversion('enquiry_submit', {
      service: values.service,
      property_type: values.propertyType,
      location: values.location.trim(),
    })

    // Honest frontend-only behavior: prepare WhatsApp enquiry message directly
    // (does not falsely claim enquiries are stored on a backend server).
    setSubmittedMessage(waMessage)
  }

  const resetForm = () => {
    setSubmittedMessage(null)
    setErrors({})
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
            {submittedMessage ? (
              /* Honest confirmation state with direct WhatsApp & Call fallback */
              <div className="rounded-2xl border-2 border-brand-green/25 bg-brand-green/5 p-6 text-center sm:p-8">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-md">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-brand-navy sm:text-2xl">
                  Your Enquiry Details Are Ready!
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm text-slate-700 sm:text-base">
                  Thank you, <strong>{values.fullName.trim()}</strong>. Because this website does not
                  store customer enquiries on a server, tap the button below to send your enquiry
                  directly to our team on WhatsApp or call us now.
                </p>

                <div className="mx-auto mt-5 max-w-md rounded-xl bg-white p-4 text-left text-xs text-slate-700 shadow-sm ring-1 ring-brand-navy/10 sm:text-sm">
                  <p>
                    <strong className="text-brand-navy">Service:</strong> {values.service}
                  </p>
                  <p className="mt-1">
                    <strong className="text-brand-navy">Property:</strong> {values.propertyType}
                  </p>
                  <p className="mt-1">
                    <strong className="text-brand-navy">Area:</strong> {values.location}
                  </p>
                  <p className="mt-1">
                    <strong className="text-brand-navy">Mobile:</strong> +91{' '}
                    {normalizeIndianMobile(values.mobile)}
                  </p>
                </div>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppLink(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversion('whatsapp_click', { source: 'enquiry_confirmation' })
                    }
                    className="btn-whatsapp px-7 py-3.5 text-base"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>
                  <a
                    href={getPhoneLink()}
                    onClick={() => trackConversion('call_click', { source: 'enquiry_confirmation' })}
                    className="btn-primary px-7 py-3.5 text-base"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>Call {business.phoneDisplay}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-4 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-green"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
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

                {/* Submit & WhatsApp fallback row */}
                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-brand-navy/10 pt-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Instant WhatsApp enquiry fallback • No spam • Free inspection guidance across{' '}
                    {business.city}.
                  </p>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button type="submit" className="btn-green px-7 py-3.5 text-base font-bold">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>
                    <a
                      href={getWhatsAppLink(
                        buildEnquiryWhatsAppMessage({
                          fullName: values.fullName || 'Customer',
                          mobile: values.mobile || 'Not shared yet',
                          service: values.service,
                          propertyType: values.propertyType,
                          location: values.location || business.city,
                          message: values.message,
                        }),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion('whatsapp_click', { source: 'enquiry_fallback' })
                      }
                      className="btn-outline px-5 py-3.5 text-sm font-bold text-[#1E9E52] hover:border-[#1E9E52] hover:bg-[#1E9E52]/5"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>WhatsApp Instead</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
