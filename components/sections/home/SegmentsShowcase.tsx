import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import SegmentCard from '@/components/ui/SegmentCard'
import { segments } from '@/lib/constants/segments'
import FadeInView from '@/components/animations/FadeInView'
import StaggerChildren from '@/components/animations/StaggerChildren'

export default function SegmentsShowcase() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Healthcare Segments</SectionLabel>
          <AnimatedHeading
            text="Specialized Formulations for Every Need"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            Targeted solutions across orthopedic, gynecology, dermatology, and
            beautician segments with proven efficacy.
          </p>
        </FadeInView>

        <StaggerChildren className="mb-12 grid gap-8 md:grid-cols-2">
          {segments.map((segment) => (
            <SegmentCard key={segment.id} segment={segment} />
          ))}
        </StaggerChildren>

        <FadeInView className="text-center">
          <Link
            href="/segments"
            className="transition-base inline-flex items-center gap-2 font-accent text-lg font-semibold text-brand-teal hover:gap-3"
          >
            Explore All Segments <ArrowRight className="h-5 w-5" />
          </Link>
        </FadeInView>
      </div>
    </section>
  )
}
