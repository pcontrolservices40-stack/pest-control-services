import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqs } from '@/data/faq'
import SectionHeading from '@/components/SectionHeading'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

export default function FAQ() {
  const { reduceAnimations } = useDeviceCapability()
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)

  const toggle = (id: string) => setOpenId((current) => (current === id ? null : id))

  return (
    <section
      id="faq"
      className="section-padding bg-white"
      aria-labelledby="faq-title"
    >
      <div className="container-page">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          description="Simple, clear answers to common questions about our pest control services, 100 Days Warranty and booking process."
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id
            const buttonId = `faq-button-${faq.id}`
            const panelId = `faq-panel-${faq.id}`

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl bg-brand-light/70 transition-all duration-200 ring-1 ${
                  isOpen
                    ? 'bg-white shadow-card ring-brand-sky'
                    : 'ring-brand-navy/10 hover:ring-brand-navy/25'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold text-brand-navy sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? 'bg-brand-navy text-white' : 'bg-white text-brand-navy'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceAnimations ? 0.12 : 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-sm font-medium text-slate-600">
            Have another question? Reach out directly and our team will gladly assist you.
          </p>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppLink label="Ask on WhatsApp" trackingSource="faq" />
            <CallButton variant="outline" label="Call Now" trackingSource="faq" />
          </div>
        </div>
      </div>
    </section>
  )
}
