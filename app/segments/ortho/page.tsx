import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Orthopedic Segment | Zealous Remedies',
  description:
    'Specialized orthopedic formulations for bone health, joint support, and musculoskeletal wellness.',
}

export default function OrthoSegment() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Orthopedic Segment
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Comprehensive range of orthopedic formulations including calcium
          supplements, joint support, and bone health products.
        </p>
      </div>
    </div>
  )
}
