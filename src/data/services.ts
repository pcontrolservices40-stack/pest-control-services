import { BedDouble, Bug, Home, Rat, ShieldAlert, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  name: string              // Exact dropdown / enquiry name
  tagline: string           // Short punchy line inspired by poster
  shortDescription: string
  intro: string             // Shown in Service Details Modal
  image: string             // Real photo in public/images
  icon: LucideIcon
  startingPrice?: string    // Advertised starting price (from poster)
  accentColor: string       // Distinct subtle accent for interactive card feel
  badgeBg: string
  commonProblems: string[]
  treatmentOverview: string[]
  benefits: string[]
  highlights: string[]
}

export const services: Service[] = [
  {
    id: 'termite-control',
    name: 'Termite Control',
    tagline: 'Protect your property from silent destroyers',
    shortDescription:
      'Targeted protection for wooden doors, wardrobes, modular kitchens, walls and furniture against damaging termites.',
    intro:
      'Termites silently damage wooden structures, furniture, and walls before signs become visible. Our termite control treatment focuses on inspected wooden joints, wall edges, and entry pathways using quality Bayer products as represented by the business.',
    image: '/images/termite.jpg',
    icon: Home,
    startingPrice: '₹4,000',
    accentColor: 'border-t-brand-navy',
    badgeBg: 'bg-brand-navy/10 text-brand-navy',
    highlights: ['Wood & wall inspection', 'Targeted barrier treatment', '100 Days Warranty'],
    commonProblems: [
      'Hollow-sounding wooden doors, cupboards, and window frames',
      'Mud tubes along walls, skirting boards, or ceiling corners',
      'Fine sawdust-like debris or discarded wings near furniture',
      'Moisture-affected cabinets in kitchens and bathrooms',
    ],
    treatmentOverview: [
      'Free inspection of visible wooden structures, wardrobes, and wall junctions',
      'Targeted application on affected areas and vulnerable entry points',
      'Careful treatment planning for residential flats, duplexes, and offices',
      'Clear post-treatment guidance to help protect your woodwork',
    ],
    benefits: [
      'Helps safeguard valuable wooden furniture and doors',
      'No-smell chemical options selected for home comfort',
      'Backed by our 100 Days Warranty on all services',
      'Suitable for 1 BHK, 2 BHK, 3 BHK, villas, and commercial spaces',
    ],
  },
  {
    id: 'cockroach-control',
    name: 'Cockroach Control',
    tagline: 'Keep your home clean & healthy',
    shortDescription:
      'Effective kitchen, bathroom, drainage and living-area treatment focused on cockroach hiding spots.',
    intro:
      'Cockroaches contaminate kitchen surfaces, hide behind appliances, and affect everyday hygiene. Our service targets cracks, cabinet hinges, sinks, and dark damp corners where cockroaches breed and shelter.',
    image: '/images/cockroach.jpg',
    icon: Bug,
    startingPrice: '₹1,600',
    accentColor: 'border-t-brand-green',
    badgeBg: 'bg-brand-green/10 text-brand-green',
    highlights: ['Kitchen & sink focus', 'No-smell application', '100 Days Warranty'],
    commonProblems: [
      'Cockroaches emerging at night around kitchen counters and sinks',
      'Infestation inside modular kitchen hinges, drawers, and gas stoves',
      'Activity near bathroom drains, washing areas, and utility ducts',
      'Persistent sightings despite regular household sprays',
    ],
    treatmentOverview: [
      'Inspection of kitchen cabinets, drain outlets, appliances, and crevices',
      'Precision application in hiding zones and movement pathways',
      'Minimal disruption to your daily kitchen routine',
      'Practical hygiene and prevention tips shared after treatment',
    ],
    benefits: [
      'Promotes a cleaner, healthier kitchen and living space',
      'Careful, no-smell application practices suitable for homes',
      'Covered under our 100 Days Warranty',
      'Quick, convenient scheduling across Hyderabad',
    ],
  },
  {
    id: 'bedbugs-control',
    name: 'Bedbugs Control',
    tagline: 'Sleep without worry',
    shortDescription:
      'Thorough treatment for mattresses, bed frames, headboards, sofas and bedroom crevices.',
    intro:
      'Bedbugs hide deep inside mattress seams, bed joints, sofas, and curtains, disturbing rest and comfort. Our structured treatment inspects sleeping and seating areas carefully so your bedrooms feel comfortable again.',
    image: '/images/bedbug.jpg',
    icon: BedDouble,
    startingPrice: '₹2,000',
    accentColor: 'border-t-brand-sky',
    badgeBg: 'bg-brand-sky/15 text-brand-navy',
    highlights: ['Mattress & sofa care', 'Deep crevice inspection', '100 Days Warranty'],
    commonProblems: [
      'Tiny dark spots or reddish marks along mattress seams and corners',
      'Discomfort or itching after sleeping in bedrooms or sitting on sofas',
      'Bedbugs hiding inside wooden cot joints, switchboards, and wall cracks',
      'Fast spreading between adjacent bedrooms or shared flats',
    ],
    treatmentOverview: [
      'Detailed inspection of beds, mattresses, headboards, curtains, and sofas',
      'Focused treatment reaching seams, frames, cracks, and upholstery edges',
      'Clear preparation and re-entry instructions before and after service',
      'Follow-up support under our 100 Days Warranty policy',
    ],
    benefits: [
      'Restores peaceful, undisturbed sleep for your family',
      'Targets both mattresses and surrounding bedroom furniture',
      'Handled carefully with customer comfort in mind',
      'Transparent starting pricing by home size',
    ],
  },
  {
    id: 'ants-control',
    name: 'Ants Control',
    tagline: 'Stop the small invaders',
    shortDescription:
      'Block ant trails entering your kitchen, pantry, dining area, balconies and food storage spaces.',
    intro:
      'Red and black ants quickly form trails across kitchen slabs, dining tables, and wall crevices in search of food and moisture. We treat visible nests, movement trails, and entry points around doors and windows.',
    image: '/images/ant.jpg',
    icon: Sparkles,
    accentColor: 'border-t-brand-yellow',
    badgeBg: 'bg-brand-yellow/25 text-brand-navy',
    highlights: ['Entry point treatment', 'Kitchen & balcony focus', '100 Days Warranty'],
    commonProblems: [
      'Continuous ant lines around sugar jars, countertops, and pantry shelves',
      'Ants emerging from tiny floor tile gaps, window sills, and wall cracks',
      'Outdoor ants moving indoors from balconies, terraces, or gardens',
      'Repeated reappearance even after cleaning surfaces',
    ],
    treatmentOverview: [
      'Identification of active trails, nesting crevices, and entry gaps',
      'Targeted perimeter and spot treatment along kitchen and window edges',
      'Focus on keeping food preparation zones neat and clean',
      'Guidance on sealing common access points after the visit',
    ],
    benefits: [
      'Helps keep food storage and dining spaces hygienic',
      'Addresses entry trails instead of just surface spraying',
      'No-smell treatment approach for comfortable indoor spaces',
      'Includes 100 Days Warranty coverage',
    ],
  },
  {
    id: 'lizards-control',
    name: 'Lizards Control',
    tagline: 'Keep them away',
    shortDescription:
      'Practical treatment to reduce lizards on walls, ceilings, kitchens and around indoor lighting.',
    intro:
      'Wall lizards commonly gather around bright lights, kitchen walls, ventilators, and balconies. Our service focuses on perimeter walls, upper corners, window frames, and light fixtures to help reduce indoor sightings.',
    image: '/images/lizard.jpg',
    icon: ShieldAlert,
    accentColor: 'border-t-brand-navy',
    badgeBg: 'bg-brand-navy/10 text-brand-navy',
    highlights: ['Wall & ceiling edges', 'Kitchen & light zones', '100 Days Warranty'],
    commonProblems: [
      'Lizards gathering near tube lights, ceiling fans, and wall fixtures',
      'Droppings on kitchen counters, walls, wardrobes, and windows',
      'Repeated entry through balcony doors, exhaust vents, and AC gaps',
      'Uncomfortable sightings in bedrooms, corridors, and bathrooms',
    ],
    treatmentOverview: [
      'Survey of walls, ceiling edges, window vents, and balcony entryways',
      'Controlled perimeter application around high-activity light and kitchen areas',
      'Careful home-focused process with minimal mess',
      'Simple recommendations to discourage future entry',
    ],
    benefits: [
      'Creates a cleaner, more comfortable home atmosphere',
      'Covers common indoor gathering spots and entry points',
      'Safe-focused handling practices for families',
      'Backed by our 100 Days Warranty',
    ],
  },
  {
    id: 'rats-control',
    name: 'Rats Control',
    tagline: 'Say no to rodents',
    shortDescription:
      'Control rats and mice across homes, parking areas and offices to protect food, cables and property.',
    intro:
      'Rats and mice can chew electrical wiring, damage stored items, and contaminate kitchens or office spaces. We inspect movement routes and entry gaps to put structured rodent control measures in place.',
    image: '/images/rat-service.svg',
    icon: Rat,
    startingPrice: '₹2,000',
    accentColor: 'border-t-brand-green',
    badgeBg: 'bg-brand-green/10 text-brand-green',
    highlights: ['Activity inspection', 'Wiring & food protection', '100 Days Warranty'],
    commonProblems: [
      'Scratching sounds in false ceilings, storerooms, or behind appliances',
      'Chewed electrical wires, cardboard boxes, doors, or plastic containers',
      'Rodent droppings near kitchens, garages, utility rooms, or office desks',
      'Repeated entry through drainage lines, open gaps, or parking spaces',
    ],
    treatmentOverview: [
      'Inspection of nesting signs, droppings, gnaw marks, and entry pathways',
      'Placement of suitable control measures for residential or commercial sites',
      'Guidance on blocking common gaps and keeping storage areas protected',
      'Support for follow-up inspection under our 100 Days Warranty',
    ],
    benefits: [
      'Helps protect wiring, appliances, food, and property from damage',
      'Effective for flats, independent houses, shops, and offices',
      'Planned thoughtfully for family and workplace safety',
      'Starting from ₹2,000 with final quote after inspection',
    ],
  },
]

export const serviceDropdownOptions = [
  ...services.map((s) => s.name),
  'Other Pest Control',
]
