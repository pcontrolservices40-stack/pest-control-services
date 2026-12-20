import { motion } from 'framer-motion'
import { MessageSquareText } from 'lucide-react'
import { business } from '@/config/business'
import { testimonials } from '@/data/testimonials'
import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

export default function Testimonials() {
  const { reduceAnimations } = useDeviceCapability()
  const hasTestimonials = testimonials.length > 0

  return (
    <section
      id="testimonials"
      className="section-padding bg-white"
      aria-labelledby="testimonials-title"
    >
      <div className="container-page">
        {hasTestimonials ? (
          <>
            {/* Real customer feedback, from src/data/testimonials.ts */}
            <SectionHeading
              eyebrow="Customer Testimonials"
              title="What Our Customers"
              highlight="Say"
              description={`Feedback from customers of ${business.name} in ${business.city}.`}
            />

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <li key={testimonial.id} className="flex">
                  <TestimonialCard testimonial={testimonial} index={index} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            {/* No testimonials yet: show an honest, friendly message instead of fake reviews */}
            <SectionHeading
              eyebrow="Customer Feedback"
              title="Talk to Us"
              highlight="Directly"
              description="Have a question before you decide? Ask us anything about our services. We are happy to explain."
            />

            <motion.div
              className="card mx-auto flex max-w-2xl flex-col items-center p-8 text-center sm:p-10"
              initial={{ opacity: 0, y: reduceAnimations ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: reduceAnimations ? 0.2 : 0.6, ease: 'easeOut' }}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-green">
                <MessageSquareText className="h-8 w-8" aria-hidden="true" />
              </span>

              <h3 className="mt-5 text-2xl font-bold">Your questions are welcome</h3>
              <p className="mt-3 max-w-md text-slate-600">
                Message us on WhatsApp or call us. Tell us about your pest problem and we will explain the
                service, the precautions and the price.
              </p>

              <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <WhatsAppLink label="Message Us on WhatsApp" />
                <CallButton variant="outline" label="Call Now" />
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  )
}