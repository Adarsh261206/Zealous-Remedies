import Link from 'next/link'
import { ArrowRight, FileCheck, Microscope, ClipboardCheck } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import Card from '@/components/ui/Card'
import LabReportCard from '@/components/ui/LabReportCard'
import { labReports } from '@/lib/constants/labReports'

export default function LabReportsTeaser() {
  const features = [
    {
      icon: Microscope,
      title: 'Comprehensive Testing',
      description: 'Every batch undergoes rigorous quality control testing',
    },
    {
      icon: FileCheck,
      title: 'Transparent Documentation',
      description: 'Complete traceability with detailed lab reports',
    },
    {
      icon: ClipboardCheck,
      title: 'Third-Party Verification',
      description: 'Independent lab validation for quality assurance',
    },
  ]

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Quality Assurance</SectionLabel>
          <AnimatedHeading
            text="Transparent Lab Testing & Reports"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            Every product is backed by comprehensive laboratory testing and
            documentation, ensuring complete transparency and quality assurance.
          </p>
        </FadeInView>

        <div className="mb-12 grid gap-8 md:grid-cols-3">
          {features.map((feature, idx) => (
            <FadeInView key={idx} delay={idx * 0.1}>
              <Card hover className="text-center">
                <div className="mb-4 inline-flex rounded-2xl bg-brand-teal/10 p-4">
                  <feature.icon className="h-8 w-8 text-brand-teal" />
                </div>
                <h3 className="mb-3 font-display text-xl font-bold text-brand-deep">
                  {feature.title}
                </h3>
                <p className="text-brand-muted">{feature.description}</p>
              </Card>
            </FadeInView>
          ))}
        </div>

        {/* Show first 3 lab reports */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {labReports.slice(0, 3).map((report) => (
            <LabReportCard
              key={report.id}
              report={{
                title: report.productName,
                lab: report.lab,
                type: report.type,
                result: report.result,
                date: report.date,
                labReference: report.labReference,
                pdfUrl: report.pdfUrl,
              }}
            />
          ))}
        </div>

        <FadeInView className="text-center">
          <Link
            href="/lab-reports"
            className="transition-base inline-flex items-center gap-2 font-accent text-lg font-semibold text-brand-teal hover:gap-3"
          >
            View All Lab Reports <ArrowRight className="h-5 w-5" />
          </Link>
        </FadeInView>
      </div>
    </section>
  )
}
