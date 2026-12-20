import { Component, lazy, Suspense, useState } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { business } from '@/config/business'
import { services } from '@/data/services'
import CallButton from '@/components/CallButton'
import { WhatsAppLink } from '@/components/WhatsAppButton'
import { useDeviceCapability } from '@/hooks/useScrollAnimation'

// The heavy 3D scene is downloaded only when the device can handle it
const HeroScene = lazy(() => import('@/three/HouseModel'))

/* ------------------------------------------------------------------
   Safety net: if the 3D scene crashes or fails to load,
   show the static image instead of breaking the whole page.
------------------------------------------------------------------- */
interface BoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

class SceneBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/* ------------------------------------------------------------------
   Static fallback image (mobile, low-power devices, loading state).
   If hero-house.webp is missing, it falls back to your logo,
   so there is never a broken image.
------------------------------------------------------------------- */
function StaticHeroImage({ animate }: { animate: boolean }) {
  const [src, setSrc] = useState('/images/hero-house.webp')

  return (
    <div className={`flex h-full w-full items-center justify-center ${animate ? 'animate-float' : ''}`}>
      <img
        src={src}
        alt={`${business.name} - protecting homes in ${business.city}`}
        width={640}
        height={520}
        loading="eager"
        decoding="async"
        onError={() => setSrc('/logo.png')}
        className="max-h-full w-full max-w-md object-contain drop-shadow-2xl"
      />
    </div>
  )
}

export default function Hero() {
  const { use3D, reduceAnimations } = useDeviceCapability()

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduceAnimations ? 0 : 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceAnimations ? 0.2 : 0.6, delay: reduceAnimations ? 0 : delay, ease: 'easeOut' as const },
  })

  const staticImage = <StaticHeroImage animate={!reduceAnimations} />

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white"
      aria-labelledby="hero-title"
    >
      {/* Soft decorative circles */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-lime/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-brand-green/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* ---------- Text side ---------- */}
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp(0)}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-green shadow-soft ring-1 ring-brand-navy/5"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Home pest control in {business.city}
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            id="hero-title"
            className="text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl"
          >
            A Pest-Free Home… <span className="text-gradient">A Healthier Life.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-5 text-lg font-semibold text-brand-navy">
            {business.name} in {business.city}
          </motion.p>

          <motion.p
            {...fadeUp(0.3)}
            className="mx-auto mt-3 max-w-xl text-base text-slate-600 sm:text-lg lg:mx-0"
          >
            Termite, cockroach, bed bug, ant, lizard and rat control for your home. Tap WhatsApp or call us
            to get the details.
          </motion.p>

          {/* Main conversion buttons */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <WhatsAppLink label="Get Details on WhatsApp" className="sm:text-lg" />
            <CallButton label="Call Now" className="sm:text-lg" />
          </motion.div>

          {/* Quick links to the six services */}
          <motion.ul
            {...fadeUp(0.5)}
            className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start"
            aria-label="Our pest control services"
          >
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  className="inline-block rounded-full bg-white px-3 py-1.5 text-xs font-medium text-brand-navy shadow-sm ring-1 ring-brand-navy/10 transition hover:bg-brand-green hover:text-white sm:text-sm"
                >
                  {service.name}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- Visual side ---------- */}
        <motion.div
          {...fadeUp(0.2)}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none xl:aspect-[5/4]"
        >
          {use3D ? (
            <SceneBoundary fallback={staticImage}>
              <Suspense fallback={staticImage}>
                <HeroScene />
              </Suspense>
            </SceneBoundary>
          ) : (
            staticImage
          )}
        </motion.div>
      </div>
    </section>
  )
}