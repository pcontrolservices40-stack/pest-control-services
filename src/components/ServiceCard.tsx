import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { Service } from '@/data/services'
import { getServiceWhatsAppLink } from '@/utils/whatsapp'
import { WhatsAppIcon } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

interface ServiceCardProps {
  service: Service
  index?: number   // position in the list, used to stagger the animation
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const { reduceAnimations } = useDeviceCapability()
  const [imageFailed, setImageFailed] = useState(false)
  const Icon = service.icon

  return (
    <motion.article
      className="card group flex h-full w-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl"
      initial={{ opacity: 0, y: reduceAnimations ? 0 : 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: reduceAnimations ? 0.2 : 0.5,
        delay: reduceAnimations ? 0 : (index % 3) * 0.1,
        ease: 'easeOut',
      }}
      whileHover={reduceAnimations ? undefined : { y: -6 }}
    >
      {/* Image area. Shows an icon if the image is missing */}
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-light">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-light to-white">
            <Icon className="h-20 w-20 text-brand-green" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={service.image}
            alt={`${service.name} in Hyderabad`}
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Small icon badge */}
        <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-green shadow-soft">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      {/* Text area */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold">{service.name}</h3>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">{service.shortDescription}</p>

        <ul className="mt-4 space-y-2">
          {service.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* mt-auto pushes the button to the bottom so all cards line up */}
        <div className="mt-auto pt-6">
          <a
            href={getServiceWhatsAppLink(service.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full"
            aria-label={`Enquire about ${service.name} on WhatsApp (opens WhatsApp)`}
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  )
}