import { motion } from 'framer-motion'
import { CalendarCheck, ClipboardList, MessageCircle, SprayCan } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface Step {
  icon: LucideIcon
  title: string
  text: string
}

// Edit these steps to match how your business really works.
const steps: Step[] = [
  {
    icon: MessageCircle,
    title: 'Contact Us',
    text: 'Send us a WhatsApp message or give us a call.',
  },
  {
    icon: ClipboardList,
    title: 'Tell Us the Problem',
    text: 'Share the type of pest and the size of your home, such as 1 BHK, 2 BHK or 3 BHK.',
  },
  {
    icon: CalendarCheck,
    title: 'Get the Details',
    text: 'We share the service details and price, and fix a time that suits you.',
  },
  {
    icon: SprayCan,
    title: 'Service at Your Home',
    text: 'Our team visits and carries out the service, and tells you what precautions to follow.',
  },
]

export default function HowItWorks() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="how-it-works"
      className="section-padding bg-white"
      aria-labelledby="how-it-works-title"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="Getting Pest Control Is"
          highlight="Simple"
          description="Four easy steps from your first message to a more comfortable home."
        />

        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line behind the circles (laptop screens only) */}
          <div
            className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 bg-gradient-to-r from-brand-green/20 via-brand-lime to-brand-green/20 lg:block"
            aria-hidden="true"
          />

          {steps.map(({ icon: Icon, title, text }, index) => (
            <motion.li
              key={title}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.5,
                delay: reduceAnimations ? 0 : index * 0.12,
                ease: 'easeOut',
              }}
            >
              {/* Number circle with icon */}
              <div className="relative">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-white shadow-soft ring-8 ring-white">
                  <Icon className="h-9 w-9" aria-hidden="true" />
                </span>
                <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-lime text-sm font-extrabold text-brand-navy ring-4 ring-white">
                  {index + 1}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 max-w-xs text-slate-600">{text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppLink label="Start on WhatsApp" />
          <CallButton variant="outline" label="Call Now" />
        </div>
      </div>
    </section>
  )
}