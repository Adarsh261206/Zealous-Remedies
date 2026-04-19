import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sachets & Powders | Zealous Remedies',
  description:
    'High-speed sachet filling and powder manufacturing with precise dosing and packaging.',
}

export default function SachetsPowders() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Sachets & Powders
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Advanced sachet filling lines and powder blending technology for
          consistent, high-quality nutritional supplements.
        </p>
      </div>
    </div>
  )
}
