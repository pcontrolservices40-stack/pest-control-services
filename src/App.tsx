import { lazy, Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Hero from '@/sections/Hero'
import TrustIndicators from '@/sections/TrustIndicators'

// Sections below the first screen load only when needed (code splitting)
const About = lazy(() => import('@/sections/About'))
const Services = lazy(() => import('@/sections/Services'))
const WhyChooseUs = lazy(() => import('@/sections/WhyChooseUs'))
const HowItWorks = lazy(() => import('@/sections/HowItWorks'))
const Pricing = lazy(() => import('@/sections/Pricing'))
const Testimonials = lazy(() => import('@/sections/Testimonials'))
const FAQ = lazy(() => import('@/sections/FAQ'))
const Contact = lazy(() => import('@/sections/Contact'))

// Empty space shown while a section loads, so the page doesn't jump around
function SectionPlaceholder() {
  return <div className="min-h-[300px]" aria-hidden="true" />
}

export default function App() {
  return (
    <>
      {/* Lets keyboard users skip the menu */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <TrustIndicators />

        <Suspense fallback={<SectionPlaceholder />}>
          <About />
          <Services />
          <WhyChooseUs />
          <HowItWorks />
          <Pricing />
          <Testimonials />
          <FAQ />
          <Contact />
        </Suspense>
      </main>

      <Footer />

      {/* Floating button, always visible while scrolling */}
      <WhatsAppButton />
    </>
  )
}