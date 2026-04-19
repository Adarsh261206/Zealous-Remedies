import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tablets & Capsules | Zealous Remedies',
  description:
    'Premium tablets and capsules manufacturing with advanced coating technology and quality assurance.',
}

export default function TabletsCapsules() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Tablets & Capsules
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          State-of-the-art tablet compression and capsule filling technology
          ensuring precision, consistency, and quality in every unit.
        </p>
      </div>
    </div>
  )
}
