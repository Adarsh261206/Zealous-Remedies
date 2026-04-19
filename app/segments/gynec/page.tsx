import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gynecology Segment | Zealous Remedies',
  description:
    "Women's health formulations including prenatal vitamins, hormonal support, and reproductive wellness.",
}

export default function GynecSegment() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Gynecology Segment
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Specialized women&apos;s health formulations including prenatal care,
          hormonal balance, and reproductive wellness products.
        </p>
      </div>
    </div>
  )
}
