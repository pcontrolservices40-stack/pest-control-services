import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ServiceDetailModal from '@/components/ServiceDetailModal'
import Hero from '@/sections/Hero'
import EnquirySection from '@/sections/EnquirySection'
import TrustIndicators from '@/sections/TrustIndicators'
import Services from '@/sections/Services'
import PropertyCoverage from '@/sections/PropertyCoverage'
import About from '@/sections/About'
import WhyChooseUs from '@/sections/WhyChooseUs'
import Credentials from '@/sections/Credentials'
import Pricing from '@/sections/Pricing'
import ServiceAreas from '@/sections/ServiceAreas'
import FAQ from '@/sections/FAQ'
import Contact from '@/sections/Contact'
import type { Service } from '@/data/services'
import { scrollToSection } from '@/utils/scroll'

export default function App() {
  const [activeService, setActiveService] = useState<Service | null>(null)
  const [preselectedService, setPreselectedService] = useState('')
  const [preselectedProperty, setPreselectedProperty] = useState('')

  const handleEnquire = (serviceName?: string, propertyType?: string) => {
    if (serviceName) setPreselectedService(serviceName)
    if (propertyType) setPreselectedProperty(propertyType)
    scrollToSection('#enquiry')
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onSelectService={setActiveService} />

        <EnquirySection
          preselectedService={preselectedService}
          preselectedProperty={preselectedProperty}
        />

        <TrustIndicators />

        <Services
          onSelectService={setActiveService}
          onEnquireService={(serviceName) => handleEnquire(serviceName)}
        />

        <PropertyCoverage
          onSelectProperty={(propertyType) => handleEnquire(undefined, propertyType)}
        />

        <About />

        <WhyChooseUs />

        <Credentials />

        <Pricing onEnquire={(serviceName, propertyType) => handleEnquire(serviceName, propertyType)} />

        <ServiceAreas />

        <FAQ />

        <Contact />
      </main>

      <Footer onSelectService={setActiveService} />

      <WhatsAppButton />

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onEnquire={(serviceName) => handleEnquire(serviceName)}
      />
    </>
  )
}
