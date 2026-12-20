import { business } from '@/config/business'

/**
 * Builds a WhatsApp link that opens a chat with the business
 * and pre-fills the message box.
 */
export function getWhatsAppLink(message: string = business.whatsappMessage): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Builds a WhatsApp link for a specific pest control service.
 */
export function getServiceWhatsAppLink(serviceName: string): string {
  const message = `Hello, I am interested in your ${serviceName} service in ${business.city}. Please share the details.`
  return getWhatsAppLink(message)
}

/**
 * Builds a WhatsApp link for a pricing plan enquiry.
 */
export function getPricingWhatsAppLink(serviceName: string, propertyLabel: string): string {
  const message = `Hello, I would like to confirm the price for ${serviceName} (${propertyLabel}) in ${business.city}. Please share the details.`
  return getWhatsAppLink(message)
}

/**
 * Builds a structured WhatsApp enquiry message from form fields.
 */
export function buildEnquiryWhatsAppMessage(fields: {
  fullName: string
  mobile: string
  service: string
  propertyType: string
  location: string
  message?: string
}): string {
  const lines = [
    'Hello Hyderabads Pest Control, I would like a free inspection:',
    `• Name: ${fields.fullName.trim()}`,
    `• Mobile: ${fields.mobile.trim()}`,
    `• Service: ${fields.service}`,
    `• Property Type: ${fields.propertyType}`,
    `• Location / Area: ${fields.location.trim()}`,
  ]
  if (fields.message?.trim()) {
    lines.push(`• Message: ${fields.message.trim()}`)
  }
  lines.push('Please contact me with details and quotation.')
  return lines.join('\n')
}

/**
 * Builds a tel: link using the centrally configured phone number.
 */
export function getPhoneLink(): string {
  return `tel:${business.phoneLink}`
}
