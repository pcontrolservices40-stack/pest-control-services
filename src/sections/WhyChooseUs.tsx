import { motion } from 'framer-motion'
import { ClipboardList, Home, IndianRupee, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { business } from '@/config/business'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface Reason {
  icon: LucideIcon
  title: string
  text: string
}

// Honest reasons only. Edit them to match how your business really works.
const reasons: Reason[] = [
  {
    icon: MessageCircle,
    title: 'Easy to Reach',
    text: 'Call us or send a WhatsApp message. No forms and no waiting around.',
  },
  {
    icon: ShieldCheck,
    title: 'Six Common Pests Covered',
    text: 'Termites, cockroaches, bed bugs, ants, lizards and rats, all from one service provider.',
  },
  {
    icon: Home,
    title: 'Plans by Home Size',
    text: 'Services for 1 BHK, 2 BHK, 3 BHK and bigger homes.',
  },
  {
    icon: IndianRupee,
    title: 'Clear Pricing',
    text: 'See the prices by home size, or ask us for the details before you decide.',
  },
  {
    icon: ClipboardList,
    title: 'Clear Guidance',
    text: 'We tell you how to prepare and what precautions to follow after the service.',
  },
  {
    icon: MapPin,
    title: `Local to ${business.city}`,
    text: `We focus on homes in ${business.city}, so you deal with a local team.`,
  },
]

export default function WhyChooseUs() {
  const { reduceAnimations } = useDeviceCapability()

  return (
    <section
      id="why-us"
      className="section-padding relative overflow-hidden bg-brand-navy"
      aria-labelledby="why-us-title"
    >
      {/* Soft glow decorations */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-lime/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="Why Homes in Hyderabad Contact"
          highlight={business.name}
          description="Simple, clear and easy. Here is what you can expect when you get in touch."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <motion.li
              key={title}
              className="group rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur transition duration-300 hover:bg-white/10 hover:ring-brand-lime/50"
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: reduceAnimations ? 0.2 : 0.5,
                delay: reduceAnimations ? 0 : (index % 3) * 0.1,
                ease: 'easeOut',
              }}
              whileHover={reduceAnimations ? undefined : { y: -6 }}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lime text-brand-navy transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold !text-white">{title}</h3>
              <p className="mt-2 text-white/75">{text}</p>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppLink label="Chat on WhatsApp" />
          <CallButton variant="light" label="Call Now" />
        </div>
      </div>
    </section>
  )
}