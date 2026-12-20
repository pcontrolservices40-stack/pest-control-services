// ============================================================
//  CONVERSION TRACKING INTEGRATION POINT
//  Ready for Google Ads (gtag) or Google Tag Manager (dataLayer).
//  No fake tracking IDs are hardcoded. When your client configures
//  GA4/GTM/Google Ads in index.html, these events flow automatically.
// ============================================================

export type ConversionEvent =
  | 'enquiry_submit'
  | 'whatsapp_click'
  | 'call_click'
  | 'service_view'
  | 'pricing_enquire'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
  }
}

export function trackConversion(
  event: ConversionEvent,
  params: Record<string, string | number | undefined> = {},
): void {
  if (typeof window === 'undefined') return

  // Push to GTM dataLayer if present
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...params })
  }

  // Send to gtag (GA4 / Google Ads) if present
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }
}
