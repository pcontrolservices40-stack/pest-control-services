// ============================================================
//  CENTRAL BUSINESS CONFIGURATION
//  Update phone number, address, metrics, or coverage areas here.
//  Every component across the website reads from this single file.
// ============================================================

export interface BusinessStat {
  id: string
  value: string
  label: string
  note?: string
}

export const business = {
  // ---------- Brand Identity ----------
  name: 'Hyderabads Pest Control',
  shortName: 'Hyderabads Pest Control',
  tagline: 'A Pest Free Home... A Healthier Life...',
  safetySlogan: 'Your Safety, Our Priority',
  closingSlogan: 'Choose Hyderabads Pest Control — Because a Pest Free Home Matters!',
  warrantyLabel: '100 Days Warranty',
  warrantySubtext: 'Warranty coverage on all services',
  city: 'Hyderabad',
  state: 'Telangana',
  country: 'India',

  // ---------- Verified Business Phone (DO NOT replace with poster number) ----------
  phoneDisplay: '+91 99633 49196',
  phoneLink: '+919963349196',

  // ---------- WhatsApp Configuration ----------
  whatsappNumber: '919963349196',
  whatsappMessage:
    'Hello, I am interested in your pest control services. Please share the details.',

  // ---------- Contact & Office Location ----------
  email: 'pestcontrolservices10@gmail.com',
  addressShort: 'Dammaiguda, Opp. Nobel High School',
  address: 'Dammaiguda, Opp. Nobel High School, Hyderabad, Telangana, India',

  // ---------- Working Hours (edit if needed) ----------
  timings: [
    { days: 'Monday – Sunday', hours: '9:00 AM – 7:00 PM' },
  ],

  // ---------- Configurable Achievement Counters ----------
  // NOTE: Confirm final figures with the business owner before publishing live ads.
  stats: [
    {
      id: 'experience',
      value: '~10 Yrs',
      label: 'Experience in Pest Control',
      note: 'Subject to confirmation',
    },
    {
      id: 'families',
      value: '5,000+',
      label: 'Families Served',
      note: 'Reported by business',
    },
    {
      id: 'warranty',
      value: '100 Days',
      label: 'Service Warranty',
      note: 'On all services',
    },
    {
      id: 'services',
      value: '6 Core',
      label: 'Pest Control Services',
      note: 'Home & Commercial',
    },
  ] as BusinessStat[],

  // ---------- Property Types Served ----------
  propertyTypes: [
    '1 BHK',
    '2 BHK',
    '3 BHK',
    'Duplex House',
    'Independent House',
    'Residential Flat',
    'Office / Commercial Property',
    'Other',
  ] as const,

  // ---------- Editable Hyderabad Service Coverage Areas ----------
  // Service coverage areas only (not physical branch offices).
  serviceAreas: [
    'Dammaiguda',
    'AS Rao Nagar',
    'ECIL',
    'Kapra',
    'Sainikpuri',
    'Uppal',
    'Nagaram',
    'Keesara',
    'Secunderabad',
    'Tarnaka',
    'Habsiguda',
    'LB Nagar',
    'Gachibowli',
    'Madhapur',
    'Kukatpally',
    'Miyapur',
    'Banjara Hills',
    'Jubilee Hills',
    'Kondapur',
    'Begumpet',
  ],

  // ---------- Credentials (no fabricated license/certificate numbers) ----------
  credentials: [
    {
      id: 'gst',
      title: 'GST Registered',
      subtitle: 'Registered Business Entity',
      description: 'Compliant business operations with proper billing and documentation.',
    },
    {
      id: 'skill-india',
      title: 'Skill India Certified',
      subtitle: 'Certified Service Training',
      description: 'Credential highlighted by the business; certificate available on request.',
    },
    {
      id: 'labour',
      title: 'Labour Licence',
      subtitle: 'Authorized Establishment',
      description: 'Operating with labour licence documentation as represented by the business.',
    },
  ],

  // ---------- Social Links (leave empty to hide) ----------
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    twitter: '',
  },

  // ---------- Website URL ----------
  siteUrl: 'https://pest-control-services.onrender.com',
}

export type Business = typeof business
export type PropertyType = (typeof business.propertyTypes)[number]
