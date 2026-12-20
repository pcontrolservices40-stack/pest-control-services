// ============================================================
//  SERVICE PRICING CONFIGURATION (Extracted from Client Poster)
//  Update prices here to reflect everywhere on the site.
// ============================================================

export interface PriceTier {
  label: string
  price: string
  propertyType: string // Used when pre-selecting in enquiry form
}

export interface PricingCategory {
  id: string
  serviceName: string
  subtitle: string
  featured?: boolean
  tiers?: PriceTier[]
  startingFrom?: string
  note?: string
}

export const pricingCategories: PricingCategory[] = [
  {
    id: 'termite-control',
    serviceName: 'Termite Control',
    subtitle: 'Complete woodwork & wall protection',
    featured: true,
    tiers: [
      { label: '1 BHK', price: '₹4,000', propertyType: '1 BHK' },
      { label: '2 BHK', price: '₹5,000', propertyType: '2 BHK' },
      { label: '3 BHK', price: '₹6,000', propertyType: '3 BHK' },
      { label: 'Above', price: '₹7,000+', propertyType: 'Independent House' },
    ],
  },
  {
    id: 'cockroach-control',
    serviceName: 'Cockroach Control',
    subtitle: 'Kitchen, bathroom & living areas',
    tiers: [
      { label: '1 BHK', price: '₹1,600', propertyType: '1 BHK' },
      { label: '2 BHK', price: '₹1,800', propertyType: '2 BHK' },
      { label: '3 BHK', price: '₹2,000', propertyType: '3 BHK' },
      { label: 'Above', price: '₹2,500+', propertyType: 'Independent House' },
    ],
  },
  {
    id: 'bedbugs-control',
    serviceName: 'Bedbugs Control',
    subtitle: 'Mattresses, beds, sofas & bedrooms',
    tiers: [
      { label: '1 BHK', price: '₹2,000', propertyType: '1 BHK' },
      { label: '2 BHK', price: '₹2,500', propertyType: '2 BHK' },
      { label: '3 BHK', price: '₹3,000', propertyType: '3 BHK' },
      { label: 'Above', price: '₹4,000+', propertyType: 'Independent House' },
    ],
  },
  {
    id: 'rats-control',
    serviceName: 'Rats Control',
    subtitle: 'Homes, parking & commercial spaces',
    startingFrom: '₹2,000',
    note: 'Inspection-based pricing for flats, independent houses, offices & commercial spaces.',
  },
]

export const pricingDisclaimer =
  'Prices are indicative and may vary depending on property size, infestation level and treatment requirements. Contact us for a final quotation.'
