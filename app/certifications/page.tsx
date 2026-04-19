'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Award, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import {
  certifications,
  type Certification,
} from '@/lib/constants/certifications'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import { cn } from '@/lib/utils/cn'

// Note: Metadata is defined in layout.tsx for this page

// Certification credibility hierarchy
const certOrder = ['WHO-GMP', 'ISO 9001:2015', 'GMP', 'FSSAI']

// Enhanced descriptions for B2B buyers
const certDescriptions: Record<string, string> = {
  'WHO-GMP':
    "The World Health Organization's Good Manufacturing Practice certification confirms our facility meets international standards — making our products export-eligible to regulated markets worldwide.",
  'ISO 9001:2015':
    'Our Quality Management System is certified to ISO 9001:2015 — ensuring consistent, documented, and auditable processes from raw material intake to finished goods dispatch.',
  GMP: 'Good Manufacturing Practice certification confirms our manufacturing environment, equipment, and processes consistently produce safe, quality products.',
  FSSAI:
    'FSSAI approval confirms our nutraceutical products meet Indian food safety standards — essential for domestic market distribution and brand compliance.',
}

export default function CertificationsPage() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  // Sort certifications by credibility hierarchy
  const sortedCertifications = [...certifications].sort((a, b) => {
    const aIndex = certOrder.indexOf(a.name)
    const bIndex = certOrder.indexOf(b.name)
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex)
  })

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null)
      }
    }

    if (selectedCert) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedCert])

  return (
    <>
      {/* Hero Section - Light Background */}
      <div className="section-padding bg-brand-cream">
        <div className="container-custom">
          <FadeInView className="mx-auto max-w-4xl text-center">
            <SectionLabel>Quality Certifications</SectionLabel>
            <AnimatedHeading
              text="Certified Excellence in Every Batch"
              variant="display"
              className="mb-6"
            />
            <p className="text-xl text-brand-muted">
              Our certifications reflect our unwavering commitment to quality,
              safety, and regulatory compliance. Every product manufactured
              meets international standards.
            </p>
          </FadeInView>
        </div>
      </div>

      {/* Certifications Grid - Dark Background */}
      <div className="section-padding bg-brand-deep">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {sortedCertifications.map((cert, idx) => {
              const isFeatured = cert.name === 'WHO-GMP'

              return (
                <FadeInView key={cert.id} delay={idx * 0.1}>
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className={cn(
                      'relative w-full text-left',
                      'rounded-2xl bg-white/5 p-6 backdrop-blur-sm',
                      'border border-brand-teal/30',
                      'transition-all duration-[250ms] ease-out',
                      'hover:bg-white/10',
                      'hover:shadow-[0_0_0_1px_#0D7377,0_0_20px_rgba(13,115,119,0.15)]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal',
                      isFeatured && 'lg:col-span-2'
                    )}
                  >
                    {/* Featured Badge */}
                    {isFeatured && (
                      <div className="absolute right-4 top-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/20 px-2.5 py-1 font-accent text-xs font-semibold text-brand-gold">
                          <Award className="h-3 w-3" />
                          Featured
                        </span>
                      </div>
                    )}

                    {/* Circular Seal/Emblem - 80x80px */}
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-teal/10">
                      {cert.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cert.imageUrl}
                          alt=""
                          className="h-16 w-16 object-contain"
                          aria-hidden="true"
                        />
                      ) : (
                        <Award
                          className="h-10 w-10 text-brand-teal"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Cert Name - 18px Playfair, white */}
                    <h3 className="mb-2 text-center font-display text-lg font-bold text-white">
                      {cert.name}
                    </h3>

                    {/* Issuing Body - 11px Space Grotesk, teal, tracked */}
                    <p className="mb-3 text-center font-accent text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-teal">
                      {cert.issuingBody}
                    </p>

                    {/* Scope - 13px Inter, white 70%, max 2 lines */}
                    <p className="mb-4 line-clamp-2 text-center text-[13px] leading-relaxed text-white/70">
                      {cert.scope}
                    </p>

                    {/* Status Badge - Valid & Current */}
                    <div className="mb-4 flex justify-center">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5">
                        <div
                          className="h-2 w-2 rounded-full bg-green-500"
                          aria-hidden="true"
                        />
                        <span className="font-accent text-xs font-medium text-green-400">
                          Valid & Current
                        </span>
                      </div>
                    </div>

                    {/* View Certificate Button */}
                    <div className="text-center">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2 font-accent text-sm font-medium text-white transition-colors hover:bg-white/5">
                        View Certificate
                      </span>
                    </div>
                  </button>
                </FadeInView>
              )
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
              aria-hidden="true"
            />

            {/* Modal Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div
                className="shadow-modal pointer-events-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute right-4 top-4 z-10 rounded-full bg-brand-slate/10 p-2 transition-colors hover:bg-brand-slate/20"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5 text-brand-slate" />
                </button>

                {/* Content */}
                <div className="p-8">
                  {/* Certificate Image/Icon */}
                  <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-2xl bg-brand-teal/10">
                    {selectedCert.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={selectedCert.imageUrl}
                        alt=""
                        className="h-24 w-24 object-contain"
                      />
                    ) : (
                      <Award className="h-16 w-16 text-brand-teal" />
                    )}
                  </div>

                  {/* Certificate Name */}
                  <h2
                    id="modal-title"
                    className="mb-2 text-center font-display text-3xl font-bold text-brand-deep"
                  >
                    {selectedCert.name}
                  </h2>

                  {/* Issuing Body */}
                  <p className="mb-6 text-center text-brand-muted">
                    {selectedCert.issuingBody}
                  </p>

                  {/* Status Badge */}
                  <div className="mb-6 flex justify-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-accent text-sm font-semibold text-green-700">
                        Valid & Current — Certified {selectedCert.year}
                      </span>
                    </div>
                  </div>

                  {/* What This Means for Buyers */}
                  <div className="mb-6 rounded-xl border border-brand-teal/20 bg-brand-teal/5 p-4">
                    <h3 className="mb-2 font-accent text-sm font-semibold uppercase tracking-wider text-brand-teal">
                      What This Means for Buyers
                    </h3>
                    <p className="leading-relaxed text-brand-slate">
                      {certDescriptions[selectedCert.name] ||
                        selectedCert.description}
                    </p>
                  </div>

                  {/* Scope */}
                  <div className="mb-6">
                    <h3 className="mb-2 font-accent text-sm font-semibold uppercase tracking-wider text-brand-slate">
                      Scope of Certification
                    </h3>
                    <p className="leading-relaxed text-brand-slate">
                      {selectedCert.scope}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h3 className="mb-2 font-accent text-sm font-semibold uppercase tracking-wider text-brand-slate">
                      Details
                    </h3>
                    <p className="leading-relaxed text-brand-slate">
                      {selectedCert.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {selectedCert.pdfPath && (
                      <Button
                        variant="primary"
                        size="lg"
                        href={selectedCert.pdfPath}
                        icon={<Download className="h-5 w-5" />}
                        iconPosition="left"
                        className="flex-1"
                      >
                        Download Certificate
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setSelectedCert(null)}
                      className="flex-1"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
