// ============================================================
//  CUSTOMER TESTIMONIALS
//
//  IMPORTANT: Only add REAL feedback from REAL customers,
//  and only with their permission.
//  Never add made-up reviews, names or star ratings.
//
//  While this list is empty, the website shows a friendly
//  "Share your experience" message with a WhatsApp button
//  instead of fake reviews.
// ============================================================

export interface Testimonial {
  id: string
  name: string       // customer's name (first name or initials is fine)
  area: string       // e.g. "Kukatpally, Hyderabad"
  service: string    // e.g. "Cockroach Control"
  message: string    // what the customer said, in their own words
}

export const testimonials: Testimonial[] = [
  // Example of how to add one real testimonial.
  // Remove the comment marks only when you have a real one.
  //
  // {
  //   id: 't1',
  //   name: 'Customer Name',
  //   area: 'Area, Hyderabad',
  //   service: 'Cockroach Control',
  //   message: 'The exact words the customer gave you.',
  // },
]