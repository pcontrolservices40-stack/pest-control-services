// ============================================================
//  BUSINESS CONFIGURATION
//  Change your details here. The whole website updates itself.
// ============================================================

export const business = {
  // ---------- Brand ----------
  name: 'Pest Control Services',
  tagline: 'A Pest-Free Home... A Healthier Life.',
  city: 'Hyderabad',
  state: 'Telangana',
  country: 'India',

  // ---------- Phone ----------
  phoneDisplay: '+91 99633 49196',
  phoneLink: '+919963349196',

  // ---------- WhatsApp ----------
  whatsappNumber: '919963349196',

  // Message that appears pre-filled when someone taps a general WhatsApp button
  whatsappMessage:
    'Hello, I am interested in your pest control services in Hyderabad. Please share the details.',

  // ---------- Contact ----------
  email: 'pestcontrolservices10@gmail.com',
  address: 'Your street address, Hyderabad, Telangana, India',

  // ---------- Timings (edit to match the real timings) ----------
  timings: [
    { days: 'Monday - Saturday', hours: '9:00 AM - 7:00 PM' },
    { days: 'Sunday', hours: '9:00 AM - 7:00 PM' },
  ],

  // ---------- Social media (leave '' to hide a link) ----------
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    twitter: '',
  },

  // ---------- Website ----------
  siteUrl: 'https://your-domain.com',
}

export type Business = typeof business