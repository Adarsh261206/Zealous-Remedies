import { Factory, Microscope, Package, Shield } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import Card from '@/components/ui/Card'

export default function InfrastructureSection() {
  const facilities = [
    {
      icon: Factory,
      title: 'Manufacturing Units',
      description: '50,000 sq ft WHO-GMP certified production facility',
    },
    {
      icon: Microscope,
      title: 'Quality Control Lab',
      description: 'State-of-the-art testing equipment and protocols',
    },
    {
      icon: Package,
      title: 'Packaging Lines',
      description: 'High-speed automated packaging with quality checks',
    },
    {
      icon: Shield,
      title: 'Clean Rooms',
      description: 'Controlled environment for sensitive formulations',
    },
  ]

  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Infrastructure</SectionLabel>
          <AnimatedHeading
            text="World-Class Manufacturing Facilities"
            variant="section"
            className="mb-6"
          />
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility, idx) => (
            <FadeInView key={idx} delay={idx * 0.1}>
              <Card hover className="text-center">
                <div className="mb-4 inline-flex rounded-2xl bg-brand-teal/10 p-4">
                  <facility.icon className="h-8 w-8 text-brand-teal" />
                </div>
                <h3 className="mb-3 font-display text-lg font-bold text-brand-deep">
                  {facility.title}
                </h3>
                <p className="text-sm text-brand-muted">
                  {facility.description}
                </p>
              </Card>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}
