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

  // Only one answer is open at a time. null = all closed.
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)

  const toggle = (id: string) => setOpenId((current) => (current === id ? null : id))

  return (
    <section id="faq" className="section-padding bg-brand-light" aria-labelledby="faq-title">
      <div className="container-page">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          description="Quick answers to what customers ask us most. Can't find yours? Just message us."
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id
            const buttonId = `faq-button-${faq.id}`
            const panelId = `faq-panel-${faq.id}`

            return (
              <motion.div
                key={faq.id}
                className={`overflow-hidden rounded-2xl bg-white shadow-soft ring-1 transition-colors duration-300 ${
                  isOpen ? 'ring-brand-lime' : 'ring-brand-navy/5'
                }`}
                initial={{ opacity: 0, y: reduceAnimations ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: reduceAnimations ? 0.2 : 0.4,
                  delay: reduceAnimations ? 0 : Math.min(index * 0.05, 0.3),
                  ease: 'easeOut',
                }}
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
                    <span className="text-base font-semibold text-brand-navy sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-green transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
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
                      transition={{ duration: reduceAnimations ? 0.15 : 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-slate-600 sm:px-6 sm:pb-6">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Still have a question? */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <h3 className="text-2xl font-bold">Still have a question?</h3>
          <p className="mt-2 text-slate-600">Ask us directly. We are happy to help.</p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppLink label="Ask on WhatsApp" />
            <CallButton variant="outline" label="Call Now" />
          </div>
        </div>
      </div>
    </section>
  )
}