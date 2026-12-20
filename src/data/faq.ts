// ============================================================
//  FREQUENTLY ASKED QUESTIONS
//  Simple, honest answers without fabricated exclusions or claims.
// ============================================================

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqs: FAQItem[] = [
  {
    id: 'services',
    question: 'What pest control services do you offer?',
    answer:
      'We offer six core pest control services in Hyderabad: Termite Control, Cockroach Control, Bedbugs Control, Ants Control, Lizards Control and Rats Control.',
  },
  {
    id: 'book',
    question: 'How can I book a pest control service?',
    answer:
      'You can submit the Free Inspection enquiry form on this page, tap the Call Now button, or send us a message on WhatsApp with your pest problem, property type and area.',
  },
  {
    id: 'property-types',
    question: 'Do you provide pest control for residential and commercial properties?',
    answer:
      'Yes. We serve 1 BHK, 2 BHK, 3 BHK homes, duplex houses, independent houses, residential flats, offices and commercial spaces across Hyderabad.',
  },
  {
    id: 'warranty',
    question: 'What is included in the 100 Days Warranty?',
    answer:
      'We advertise a 100 Days Warranty on all our pest control services. Please speak with our team when booking so we can confirm the warranty coverage and support steps for your specific treatment.',
  },
  {
    id: 'cost',
    question: 'How much does pest control cost?',
    answer:
      'Indicative starting prices are: Termite Control from ₹4,000 (1 BHK) to ₹7,000+, Cockroach Control from ₹1,600 to ₹2,500+, Bedbugs Control from ₹2,000 to ₹4,000+, and Rats Control starting from ₹2,000. Final pricing depends on property size, infestation level and treatment requirements.',
  },
  {
    id: 'suitable-homes',
    question: 'Are your pest control treatments suitable for homes?',
    answer:
      'Yes, our treatments are planned with residential homes and customer comfort in mind, using no-smell chemicals and Bayer products as represented by our business. Our team will share any preparation and re-entry instructions before your visit.',
  },
  {
    id: 'free-inspection',
    question: 'Do you provide free inspections?',
    answer:
      'Yes, you can request a free pest control inspection using the enquiry form, by phone, or on WhatsApp. Our team will check your requirements and guide you on the right treatment plan.',
  },
  {
    id: 'areas',
    question: 'Which areas of Hyderabad do you cover?',
    answer:
      'We serve homes and businesses across Hyderabad, including areas around Dammaiguda, Secunderabad, Uppal, LB Nagar, Kukatpally, Madhapur, Gachibowli and nearby localities. Contact us to confirm availability in your area.',
  },
]
