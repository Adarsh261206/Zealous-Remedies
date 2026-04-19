import { Metadata } from 'next'
import SegmentCard from '@/components/ui/SegmentCard'
import { segments } from '@/lib/constants/segments'

export const metadata: Metadata = {
  title: 'Healthcare Segments | Zealous Remedies',
  description:
    'Specialized formulations for orthopedics, gynecology, dermatology, and beautician segments.',
}

export default function SegmentsPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Healthcare Segments
        </h1>
        <p className="mb-16 max-w-3xl text-xl text-brand-muted">
          Specialized formulations tailored for specific healthcare segments
          with proven efficacy and quality.
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          {segments.map((segment) => (
            <SegmentCard key={segment.slug} segment={segment} />
          ))}
        </div>
      </div>
    </div>
  )
}
