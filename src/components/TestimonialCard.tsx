import { motion } from 'framer-motion'
import { MapPin, Quote } from 'lucide-react'
import type { Testimonial } from '@/data/testimonials'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number   // position in the list, used to stagger the animation
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  const { reduceAnimations } = useDeviceCapability()

  // First letter of the name, shown inside a round badge
  const initial = testimonial.name.trim().charAt(0).toUpperCase() || '?'

  return (
    <motion.figure
      className="card flex h-full flex-col p-6 sm:p-7"
      initial={{ opacity: 0, y: reduceAnimations ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: reduceAnimations ? 0.2 : 0.5,
        delay: reduceAnimations ? 0 : (index % 3) * 0.1,
        ease: 'easeOut',
      }}
    >
      <Quote className="h-8 w-8 text-brand-lime" aria-hidden="true" />

      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
        {testimonial.message}
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-navy/10 pt-5">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green text-lg font-bold text-white"
          aria-hidden="true"
        >
          {initial}
        </span>

        <div className="min-w-0">
          <p className="font-semibold text-brand-navy">{testimonial.name}</p>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{testimonial.area}</span>
          </p>
          <p className="text-sm font-medium text-brand-green">{testimonial.service}</p>
        </div>
      </figcaption>
    </motion.figure>
  )
}