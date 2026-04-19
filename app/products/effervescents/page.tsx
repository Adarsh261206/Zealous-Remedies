import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Effervescents | Zealous Remedies',
  description:
    'Specialized effervescent tablet manufacturing with controlled humidity and precision formulation.',
}

export default function Effervescents() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Effervescent Tablets
        </h1>
        <p className="max-w-3xl text-xl text-brand-muted">
          Specialized manufacturing facility with controlled humidity for
          producing high-quality effervescent tablets with optimal dissolution.
        </p>
      </div>
    </div>
  )
}
