'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LabReportCard from '@/components/ui/LabReportCard'
import { labReports } from '@/lib/constants/labReports'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import { cn } from '@/lib/utils/cn'
import { FileCheck, Microscope, Shield } from 'lucide-react'
import Card from '@/components/ui/Card'

type FilterType = 'all' | 'Microbiological' | 'Safety' | 'Quality'

export default function LabReportsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const [filteredReports, setFilteredReports] = useState(labReports)

  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredReports(labReports)
    } else {
      setFilteredReports(labReports.filter((r) => r.type === activeFilter))
    }
  }, [activeFilter])

  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All Reports', count: labReports.length },
    {
      value: 'Quality',
      label: 'Quality',
      count: labReports.filter((r) => r.type === 'Quality').length,
    },
    {
      value: 'Microbiological',
      label: 'Microbiological',
      count: labReports.filter((r) => r.type === 'Microbiological').length,
    },
    {
      value: 'Safety',
      label: 'Safety',
      count: labReports.filter((r) => r.type === 'Safety').length,
    },
  ]

  const trustFeatures = [
    {
      icon: Microscope,
      title: 'Third-Party Verified',
      description: 'All tests conducted by certified independent laboratories',
    },
    {
      icon: FileCheck,
      title: 'Complete Traceability',
      description: 'Every batch documented with detailed test reports',
    },
    {
      icon: Shield,
      title: 'Regulatory Compliant',
      description: 'Testing protocols meet international quality standards',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Clinical White */}
      <div className="section-padding border-b border-brand-border bg-white">
        <div className="container-custom">
          <FadeInView className="mx-auto max-w-4xl text-center">
            <SectionLabel>Quality Evidence Hub</SectionLabel>
            <AnimatedHeading
              text="Laboratory Test Reports"
              variant="display"
              className="mb-6"
            />
            <p className="text-xl text-brand-muted">
              Transparent quality assurance with comprehensive laboratory
              testing and documentation. Every product undergoes rigorous
              third-party verification.
            </p>
          </FadeInView>
        </div>
      </div>

      {/* Trust Features */}
      <div className="border-b border-brand-border bg-brand-cream py-12">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-3">
            {trustFeatures.map((feature, idx) => (
              <FadeInView key={idx} delay={idx * 0.1}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 rounded-xl bg-brand-teal/10 p-3">
                    <feature.icon className="h-6 w-6 text-brand-teal" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-accent font-semibold text-brand-deep">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-brand-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="section-padding bg-white">
        <div className="container-custom">
          {/* Filter Buttons */}
          <div className="mb-12 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  'rounded-lg px-5 py-2.5 font-accent text-sm font-medium',
                  'transition-all duration-[250ms] ease-out',
                  'border-2',
                  activeFilter === filter.value
                    ? 'shadow-card border-brand-teal bg-brand-teal text-white'
                    : 'border-brand-border bg-white text-brand-slate hover:border-brand-teal hover:text-brand-teal'
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    'ml-2 rounded-full px-2 py-0.5 text-xs',
                    activeFilter === filter.value
                      ? 'bg-white/20'
                      : 'bg-brand-slate/10'
                  )}
                >
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Reports Grid with Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <LabReportCard
                    report={{
                      title: report.title,
                      lab: report.lab,
                      type: report.type,
                      result: report.result,
                      date: report.date,
                      labReference: report.labReference,
                      pdfUrl: report.pdfUrl,
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredReports.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center"
            >
              <p className="text-lg text-brand-muted">
                No reports found for this filter.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t border-brand-border bg-brand-cream py-16">
        <div className="container-custom">
          <FadeInView>
            <Card className="mx-auto max-w-3xl text-center">
              <h3 className="mb-4 font-display text-2xl font-bold text-brand-deep">
                Need Custom Testing Reports?
              </h3>
              <p className="mb-6 text-brand-muted">
                We can arrange specific testing protocols for your product
                requirements. Contact us to discuss your quality assurance
                needs.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-teal px-6 py-3 font-accent font-medium text-white transition-colors hover:bg-brand-teal-light"
              >
                Contact Quality Team
              </a>
            </Card>
          </FadeInView>
        </div>
      </div>
    </div>
  )
}
