import TrustStat from '@/components/ui/TrustStat'

const stats = [
  {
    value: 20,
    suffix: '+',
    label: 'Years of Operation',
    description: 'Est. 2003, Mumbai',
  },
  {
    value: 4,
    suffix: '',
    label: 'Therapy Segments',
    description: 'Ortho · Gynec · Derma · Beautician',
  },
  {
    value: 4,
    suffix: '',
    label: 'Certifications',
    description: 'GMP · ISO · FSSAI · WHO-GMP',
  },
  {
    value: 5,
    suffix: '',
    label: 'Dosage Forms',
    description: 'Tablets · Capsules · Sachets · Powders · Effervescents',
  },
]

export default function TrustStrip() {
  return (
    <section className="border-y border-brand-border bg-brand-surface py-12">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <TrustStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
