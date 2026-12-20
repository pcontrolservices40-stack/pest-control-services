import { Bug, BedDouble, Home, Rat, Squirrel, Worm } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string          // used in links and keys, e.g. "termite-control"
  name: string        // used in WhatsApp messages and card titles
  shortDescription: string
  image: string       // file inside public/images
  icon: LucideIcon    // fallback icon if the image is missing
  highlights: string[] // short bullet points on the card
}

export const services: Service[] = [
  {
    id: 'termite-control',
    name: 'Termite Control',
    shortDescription:
      'Protect wooden furniture, doors, cupboards and walls in your home from termite damage.',
    image: '/images/termite.webp',
    icon: Home,
    highlights: ['Wood and wall inspection', 'Treatment for affected areas', 'Help with prevention'],
  },
  {
    id: 'cockroach-control',
    name: 'Cockroach Control',
    shortDescription:
      'Keep your kitchen, bathrooms and living spaces free from cockroaches.',
    image: '/images/cockroach.webp',
    icon: Bug,
    highlights: ['Kitchen and bathroom focus', 'Treatment of hiding spots', 'Suitable for homes'],
  },
  {
    id: 'bed-bug-control',
    name: 'Bed Bug Control',
    shortDescription:
      'Get relief from bed bugs in mattresses, beds, sofas and bedrooms.',
    image: '/images/bedbug.webp',
    icon: BedDouble,
    highlights: ['Bed and mattress treatment', 'Sofa and bedroom areas', 'Better, undisturbed sleep'],
  },
  {
    id: 'ant-control',
    name: 'Ant Control',
    shortDescription:
      'Stop ants from entering your kitchen, storage areas and food spaces.',
    image: '/images/ant.webp',
    icon: Worm,
    highlights: ['Kitchen and storage areas', 'Entry point treatment', 'Cleaner food spaces'],
  },
  {
    id: 'lizard-control',
    name: 'Lizard Control',
    shortDescription:
      'Reduce lizards on walls, ceilings, kitchens and around lights in your home.',
    image: '/images/lizard.webp',
    icon: Squirrel,
    highlights: ['Walls and ceiling areas', 'Kitchen and light areas', 'Home-friendly approach'],
  },
  {
    id: 'rat-control',
    name: 'Rat Control',
    shortDescription:
      'Control rats and mice to protect your food, wiring and belongings.',
    image: '/images/rat.webp',
    icon: Rat,
    highlights: ['Inspection of rat activity', 'Control measures', 'Protect food and wiring'],
  },
]