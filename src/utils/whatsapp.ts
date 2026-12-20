import { business } from '@/config/business'

/**
 * Builds a WhatsApp link that opens a chat with the business
 * and fills in the message box.
 */
export function getWhatsAppLink(message: string = business.whatsappMessage): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Builds a WhatsApp link for one specific service.
 * Example: getServiceWhatsAppLink('Termite Control')
 */
export function getServiceWhatsAppLink(serviceName: string): string {
  const message = `Hello, I am interested in your ${serviceName} service in Hyderabad. Please share the details.`
  return getWhatsAppLink(message)
}

/**
 * Builds a WhatsApp link for a pricing plan enquiry.
 * Example: getPricingWhatsAppLink('Termite Control', '2 BHK')
 */
export function getPricingWhatsAppLink(serviceName: string, homeSize: string): string {
  const message = `Hello, I would like to know the price for ${serviceName} for a ${homeSize} home in Hyderabad. Please share the details.`
  return getWhatsAppLink(message)
}

/**
 * Builds a tel: link so phones can start a call with one tap.
 */
export function getPhoneLink(): string {
  return `tel:${business.phoneLink}`
}