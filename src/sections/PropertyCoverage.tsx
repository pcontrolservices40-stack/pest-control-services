import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Building2,
  Home,
  Hotel,
  Layers,
  MapPin,
  Store,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import { scrollToSection } from '@/utils/scroll'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface PropertyCoverageProps {
  onSelectProperty: (propertyType: string) => void
}

interface PropertyCardItem {
  label: string
  subtitle: string
  propertyValue: string
  icon: LucideIcon
}

const properties: PropertyCardItem[] = [
  { label: '1 BHK Homes', subtitle: 'Compact apartments', propertyValue: '1 BHK', icon: Home },
  { label: '2 BHK Homes', subtitle: 'Family flats', propertyValue: '2 BHK', icon: Home },
  { label: '3 BHK Homes', subtitle: 'Spacious residences', propertyValue: '3 BHK', icon: Layers },
  { label: 'Duplex Houses', subtitle: 'Multi-floor homes', propertyValue: 'Duplex House', icon: Hotel },
  { label: 'Independent Houses', subtitle: 'Villas & bungalows', propertyValue: 'Independent House', icon: Home },
  { label: 'Residential Flats', subtitle: 'Gated communities', propertyValue: 'Residential Flat', icon: Building2 },
  { label: 'Offices', subtitle: 'Workplaces & cabins', propertyValue: 'Office / Commercial Property', icon: Briefcase },
  { label: 'Commercial Spaces', subtitle: 'Shops & clinics', propertyValue: 'Office / Commercial Property', icon: Store },
]

export default function PropertyCoverage({ onSelectProperty }: PropertyCoverageProps) {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="properties"
      className="section-padding bg-brand-light"
      aria-labelledby="properties-title"
    >
      <div className="container-page">
        <SectionHeading
          id="properties-title"
          eyebrow="Residential & Commercial"
          title="Pest Control Solutions for"
          highlight="Every Property"
          description="From residential flats to duplex houses and offices, tap your property type to request a tailored pest control plan and free inspection."
        />

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 lg:gap-5">
          {properties.map(({ label, subtitle, propertyValue, icon: Icon }, index) => (
            <motion.button
              key={label}
              type="button"
              onClick={() => onSelectProperty(propertyValue)}
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.4,
                delay: reduceAnimations ? 0 : (index % 4) * 0.05,
                ease: 'easeOut',
              }}
              className="group flex flex-col items-start rounded-2xl bg-white p-4 text-left shadow-card ring-1 ring-brand-navy/10 transition-all duration-200 hover:-translate-y-1 hover:bg-brand-navy hover:shadow-soft hover:ring-brand-navy sm:p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-navy transition-colors group-hover:bg-brand-yellow group-hover:text-brand-navy-dark">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 text-sm font-extrabold text-brand-navy transition-colors group-hover:!text-white sm:text-base">
                {label}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 transition-colors group-hover:text-white/75">
                {subtitle}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-green transition-colors group-hover:text-brand-yellow">
                <span>Enquire</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Highlight strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-white p-6 shadow-card ring-1 ring-brand-sky/30 sm:p-8 lg:flex-row">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green">
              <MapPin className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-brand-navy sm:text-xl">
                Serving Homes and Businesses Across {business.city}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                From residential flats to independent houses and commercial spaces, we provide pest
                control solutions based on your property requirements — with free inspection and easy
                enquiry.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('#enquiry')}
            className="btn-primary shrink-0 px-7 py-3.5"
          >
            <span>Request a Free Inspection</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
