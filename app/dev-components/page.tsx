'use client'

import FadeInView from '@/components/animations/FadeInView'
import StaggerChildren from '@/components/animations/StaggerChildren'
import CounterAnimation from '@/components/animations/CounterAnimation'
import MagneticWrapper from '@/components/animations/MagneticWrapper'
import ParallaxSection from '@/components/animations/ParallaxSection'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import CertificationBadge from '@/components/ui/CertificationBadge'
import TrustStat from '@/components/ui/TrustStat'
import ProductCard from '@/components/ui/ProductCard'
import LabReportCard from '@/components/ui/LabReportCard'
import { certifications } from '@/lib/constants/certifications'
import { products } from '@/lib/constants/products'
import { Download, Star } from 'lucide-react'

export default function DevComponentsPage() {
  const mockLabReport = {
    title: 'Calcium + Vitamin D3 Tablets',
    lab: 'Varni Analytical Labs',
    type: 'Microbiological' as const,
    result: 'COMPLIANT' as const,
    date: 'March 15, 2024',
    labReference: 'VAL/2024/001',
    pdfUrl: '/documents/sample-report.pdf',
  }

  return (
    <div className="min-h-screen bg-brand-cream py-20">
      <div className="container-custom space-y-24">
        {/* Header */}
        <div className="text-center">
          <h1 className="mb-4 font-display text-5xl font-bold text-brand-deep">
            Component Showcase
          </h1>
          <p className="text-lg text-brand-muted">
            Visual QA for all UI primitives and animations
          </p>
        </div>

        {/* Section 1: Animations */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Animations</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Animation Components
            </h2>
          </div>

          {/* FadeInView */}
          <div className="space-y-6 rounded-2xl bg-white p-8">
            <h3 className="font-display text-xl font-bold text-brand-deep">
              FadeInView
            </h3>
            <div className="grid gap-6 md:grid-cols-4">
              <FadeInView direction="up">
                <div className="rounded-xl bg-brand-teal/10 p-6 text-center">
                  <p className="font-accent text-brand-teal">Fade Up</p>
                </div>
              </FadeInView>
              <FadeInView direction="down">
                <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
                  <p className="font-accent text-brand-gold">Fade Down</p>
                </div>
              </FadeInView>
              <FadeInView direction="left">
                <div className="rounded-xl bg-brand-teal/10 p-6 text-center">
                  <p className="font-accent text-brand-teal">Fade Left</p>
                </div>
              </FadeInView>
              <FadeInView direction="right">
                <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
                  <p className="font-accent text-brand-gold">Fade Right</p>
                </div>
              </FadeInView>
            </div>
          </div>

          {/* StaggerChildren */}
          <div className="space-y-6 rounded-2xl bg-white p-8">
            <h3 className="font-display text-xl font-bold text-brand-deep">
              StaggerChildren
            </h3>
            <StaggerChildren staggerDelay={0.1}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="mb-3 rounded-lg bg-brand-teal/10 p-4">
                  <p className="font-accent text-brand-teal">Item {i}</p>
                </div>
              ))}
            </StaggerChildren>
          </div>

          {/* CounterAnimation */}
          <div className="space-y-6 rounded-2xl bg-white p-8">
            <h3 className="font-display text-xl font-bold text-brand-deep">
              CounterAnimation
            </h3>
            <div className="grid gap-6 text-center md:grid-cols-4">
              <div>
                <div className="mb-2 font-display text-5xl font-bold text-brand-teal">
                  <CounterAnimation target={150} suffix="+" />
                </div>
                <p className="text-sm text-brand-muted">With Suffix</p>
              </div>
              <div>
                <div className="mb-2 font-display text-5xl font-bold text-brand-teal">
                  <CounterAnimation target={99} suffix="%" />
                </div>
                <p className="text-sm text-brand-muted">Percentage</p>
              </div>
              <div>
                <div className="mb-2 font-display text-5xl font-bold text-brand-teal">
                  <CounterAnimation target={15} suffix=" years" />
                </div>
                <p className="text-sm text-brand-muted">With Text</p>
              </div>
              <div>
                <div className="mb-2 font-display text-5xl font-bold text-brand-teal">
                  <CounterAnimation target={50000} suffix=" sqft" />
                </div>
                <p className="text-sm text-brand-muted">Large Number</p>
              </div>
            </div>
          </div>

          {/* MagneticWrapper */}
          <div className="space-y-6 rounded-2xl bg-white p-8">
            <h3 className="font-display text-xl font-bold text-brand-deep">
              MagneticWrapper
            </h3>
            <div className="flex justify-center gap-8">
              <MagneticWrapper strength={0.3}>
                <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-brand-teal font-accent text-white">
                  Hover Me
                </div>
              </MagneticWrapper>
              <MagneticWrapper strength={0.5}>
                <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-brand-gold font-accent text-white">
                  Strong
                </div>
              </MagneticWrapper>
            </div>
          </div>

          {/* ParallaxSection */}
          <div className="space-y-6 rounded-2xl bg-white p-8">
            <h3 className="font-display text-xl font-bold text-brand-deep">
              ParallaxSection
            </h3>
            <ParallaxSection
              speed={-0.3}
              className="flex h-64 items-center justify-center rounded-xl bg-gradient-to-br from-brand-teal to-brand-deep"
            >
              <p className="font-display text-2xl text-white">
                Scroll to see parallax effect
              </p>
            </ParallaxSection>
          </div>
        </section>

        {/* Section 2: Buttons */}
        <section className="space-y-8">
          <div>
            <SectionLabel>UI Components</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Button Variants
            </h2>
          </div>

          <div className="space-y-8 rounded-2xl bg-white p-8">
            {/* Primary Buttons */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Primary
              </h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary" size="sm">
                  Small Button
                </Button>
                <Button variant="primary" size="md">
                  Medium Button
                </Button>
                <Button variant="primary" size="lg">
                  Large Button
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  icon={<Download className="h-4 w-4" />}
                >
                  With Icon
                </Button>
                <Button variant="primary" size="md" showArrowOnHover>
                  With Arrow
                </Button>
                <Button variant="primary" size="md" loading>
                  Loading
                </Button>
                <Button variant="primary" size="md" disabled>
                  Disabled
                </Button>
                <Button variant="primary" size="md" magnetic>
                  Magnetic
                </Button>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Secondary
              </h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="secondary" size="sm">
                  Small Button
                </Button>
                <Button variant="secondary" size="md">
                  Medium Button
                </Button>
                <Button variant="secondary" size="lg">
                  Large Button
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  icon={<Star className="h-4 w-4" />}
                >
                  With Icon
                </Button>
              </div>
            </div>

            {/* Ghost Buttons */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Ghost
              </h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="ghost" size="sm">
                  Small Button
                </Button>
                <Button variant="ghost" size="md">
                  Medium Button
                </Button>
                <Button variant="ghost" size="lg">
                  Large Button
                </Button>
                <Button variant="ghost" size="md" showArrowOnHover>
                  With Arrow
                </Button>
              </div>
            </div>

            {/* Gold Buttons */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Gold (Premium)
              </h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="gold" size="sm">
                  Small Button
                </Button>
                <Button variant="gold" size="md">
                  Medium Button
                </Button>
                <Button variant="gold" size="lg">
                  Large Button
                </Button>
                <Button
                  variant="gold"
                  size="md"
                  icon={<Star className="h-4 w-4" />}
                >
                  Premium CTA
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Typography */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Typography</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Headings & Labels
            </h2>
          </div>

          <div className="space-y-8 rounded-2xl bg-white p-8">
            {/* SectionLabel */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Section Labels
              </h3>
              <div className="space-y-4">
                <SectionLabel>Default Label</SectionLabel>
                <div className="rounded-lg bg-brand-deep p-4">
                  <SectionLabel variant="white">White Label</SectionLabel>
                </div>
              </div>
            </div>

            {/* AnimatedHeading */}
            <div className="space-y-6">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Animated Headings
              </h3>
              <AnimatedHeading text="Display Heading Style" variant="display" />
              <AnimatedHeading text="Section Heading Style" variant="section" />
              <AnimatedHeading
                text="Subheading Style for Supporting Text"
                variant="sub"
              />
              <AnimatedHeading
                text="Heading with Highlighted Words"
                variant="section"
                highlightWords={['Highlighted', 'Words']}
              />
            </div>
          </div>
        </section>

        {/* Section 4: Certification Badges */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Certifications</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Certification Badges
            </h2>
          </div>

          <div className="space-y-8 rounded-2xl bg-white p-8">
            {/* Compact Variant */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Compact (for navbar/footer)
              </h3>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <CertificationBadge
                    key={cert.id}
                    cert={cert}
                    variant="compact"
                  />
                ))}
              </div>
            </div>

            {/* Card Variant */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-brand-deep">
                Card (for certifications page)
              </h3>
              <div className="grid gap-6 md:grid-cols-4">
                {certifications.map((cert) => (
                  <CertificationBadge
                    key={cert.id}
                    cert={cert}
                    variant="card"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Trust Stats */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Statistics</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Trust Stats
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <TrustStat
                value={150}
                suffix="+"
                label="Products Manufactured"
                delay={0}
              />
              <TrustStat
                value={99}
                suffix="%"
                label="Quality Compliance"
                delay={0.1}
              />
              <TrustStat
                value={15}
                suffix=" years"
                label="Industry Experience"
                delay={0.2}
              />
              <TrustStat
                value={50000}
                suffix=" sqft"
                label="Manufacturing Facility"
                delay={0.3}
                showDivider={false}
              />
            </div>
          </div>
        </section>

        {/* Section 6: Product Cards */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Products</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Product Cards
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section 7: Lab Report Cards */}
        <section className="space-y-8">
          <div>
            <SectionLabel>Lab Reports</SectionLabel>
            <h2 className="mb-8 mt-4 font-display text-3xl font-bold text-brand-deep">
              Lab Report Cards
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <LabReportCard report={mockLabReport} />
            <LabReportCard
              report={{
                ...mockLabReport,
                title: 'Protein Powder Safety Test',
                type: 'Safety',
              }}
            />
            <LabReportCard
              report={{
                ...mockLabReport,
                title: 'Multivitamin Quality Analysis',
                type: 'Quality',
              }}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
