import { Package, Box, Boxes } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import Card from '@/components/ui/Card'

export default function PackagingOptions() {
  const options = [
    {
      icon: Package,
      title: 'Blister Packs',
      description: 'Alu-alu and PVC blister packaging for tablets and capsules',
    },
    {
      icon: Box,
      title: 'Bottles & Jars',
      description: 'HDPE bottles with tamper-evident seals',
    },
    {
      icon: Boxes,
      title: 'Cartons & Boxes',
      description: 'Custom printed mono cartons and corrugated boxes',
    },
  ]

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Packaging Solutions</SectionLabel>
          <AnimatedHeading
            text="Complete Packaging Services"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            From primary to tertiary packaging, we offer comprehensive solutions
            tailored to your product requirements.
          </p>
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-3">
          {options.map((option, idx) => (
            <FadeInView key={idx} delay={idx * 0.1}>
              <Card hover className="text-center">
                <div className="mb-4 inline-flex rounded-2xl bg-brand-teal/10 p-4">
                  <option.icon className="h-8 w-8 text-brand-teal" />
                </div>
                <h3 className="mb-3 font-display text-xl font-bold text-brand-deep">
                  {option.title}
                </h3>
                <p className="text-brand-muted">{option.description}</p>
              </Card>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}
