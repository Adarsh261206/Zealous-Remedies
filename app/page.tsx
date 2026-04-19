import { Metadata } from 'next'
import HeroCard from '@/components/sections/home/HeroCard'
import EnquiryBar from '@/components/sections/home/EnquiryBar'
import BottomTrustCards from '@/components/sections/home/BottomTrustCards'
import ScrollMarquee from '@/components/sections/home/ScrollMarquee'
import AboutSnapshot from '@/components/sections/home/AboutSnapshot'
import ProductsGrid from '@/components/sections/home/ProductsGrid'
import SegmentsShowcase from '@/components/sections/home/SegmentsShowcase'
import CertificationsBlock from '@/components/sections/home/CertificationsBlock'
import LabReportsTeaser from '@/components/sections/home/LabReportsTeaser'
import ProcessSection from '@/components/sections/home/ProcessSection'
import ContactCTA from '@/components/sections/home/ContactCTA'

export const metadata: Metadata = {
  title:
    'Zealous Remedies | WHO-GMP Certified Contract Manufacturer Mumbai | Nutraceuticals & Ayurvedic',
  description:
    '20+ years of pharmaceutical-grade manufacturing. WHO-GMP, ISO 9001:2015 & FSSAI certified. Tablets, capsules, sachets, powders & effervescents. Ortho, gynec, derma & beautician segments. Mumbai.',
  alternates: {
    canonical: 'https://zealousremedies.com',
  },
  openGraph: {
    title: 'Zealous Remedies | WHO-GMP Certified Contract Manufacturer Mumbai',
    description:
      '20+ years of pharmaceutical-grade manufacturing. WHO-GMP, ISO 9001:2015 & FSSAI certified.',
    url: 'https://zealousremedies.com',
  },
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Cream Background Wrapper */}
      <div className="bg-[#F0EDE6] p-2.5 md:p-4">
        <HeroCard />
        <EnquiryBar />
        <BottomTrustCards />
        <ScrollMarquee />
      </div>

      {/* Rest of the page */}
      <AboutSnapshot />
      <ProductsGrid />
      <SegmentsShowcase />
      <CertificationsBlock />
      <LabReportsTeaser />
      <ProcessSection />
      <ContactCTA />
    </>
  )
}
