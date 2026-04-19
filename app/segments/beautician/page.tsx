import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Beautician Segment | Zealous Remedies',
  description:
    'Professional beauty supplements for salons and beauticians focusing on skin, hair, and nail health.',
}

export default function BeauticianSegment() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Beautician Segment
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Professional-grade beauty supplements designed for salons and
          beauticians, focusing on comprehensive beauty wellness.
        </p>
      </div>
    </div>
  )
}
