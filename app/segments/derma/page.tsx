import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dermatology Segment | Zealous Remedies',
  description:
    'Dermatological supplements for skin health, hair care, and beauty from within.',
}

export default function DermaSegment() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Dermatology Segment
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Advanced dermatological formulations for skin health, hair care, and
          beauty supplements with clinically proven ingredients.
        </p>
      </div>
    </div>
  )
}
