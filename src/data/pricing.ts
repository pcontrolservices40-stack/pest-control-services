// ============================================================
//  PRICING CONFIGURATION
//  Edit the numbers below using the prices from your poster.
//
//  - Write a price as a number, e.g. 1500  (no ₹ sign, no commas)
//  - Leave it as null if you don't want to show a price.
//    The website will then show "Call for price" instead.
// ============================================================

export type HomeSize = '1 BHK' | '2 BHK' | '3 BHK' | 'Above 3 BHK'

export interface PricingCategory {
  id: string
  serviceName: string          // used in the WhatsApp message
  note?: string                // optional small text under the title
  prices: Record<HomeSize, number | null>
}

export const homeSizes: HomeSize[] = ['1 BHK', '2 BHK', '3 BHK', 'Above 3 BHK']

export const pricingCategories: PricingCategory[] = [
  {
    id: 'termite',
    serviceName: 'Termite Control',
    note: 'Final quote depends on the inspection.',
    prices: {
      '1 BHK': null,
      '2 BHK': null,
      '3 BHK': null,
      'Above 3 BHK': null,
    },
  },
  {
    id: 'cockroach',
    serviceName: 'Cockroach Control',
    prices: {
      '1 BHK': null,
      '2 BHK': null,
      '3 BHK': null,
      'Above 3 BHK': null,
    },
  },
  {
    id: 'bed-bug',
    serviceName: 'Bed Bug Control',
    prices: {
      '1 BHK': null,
      '2 BHK': null,
      '3 BHK': null,
      'Above 3 BHK': null,
    },
  },
  {
    id: 'rat',
    serviceName: 'Rat Control',
    prices: {
      '1 BHK': null,
      '2 BHK': null,
      '3 BHK': null,
      'Above 3 BHK': null,
    },
  },
]

// Text shown when a price is null
export const priceOnRequestText = 'Call for price'

// Small disclaimer shown under the pricing table. Edit freely.
export const pricingDisclaimer =
  'Prices may vary based on the condition of the property. Please call or WhatsApp us to confirm.'

/**
 * Turns a price into text for the website.
 * 1500 -> "₹1,500"    null -> "Call for price"
 */
export function formatPrice(price: number | null): string {
  if (price === null) return priceOnRequestText
  return `₹${price.toLocaleString('en-IN')}`
}