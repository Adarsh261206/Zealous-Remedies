import { Heart, Award, Users, Zap } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'

export default function ValuesSection() {
  const values = [
    {
      icon: Heart,
      title: 'Quality First',
      description: 'Uncompromising standards in every product we manufacture',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Continuous improvement and pursuit of perfection',
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'Building long-term relationships based on trust',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Embracing technology and research-driven solutions',
    },
  ]

  return (
    <section className="section-padding bg-brand-deep text-white">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel className="text-brand-gold">Our Values</SectionLabel>
          <AnimatedHeading
            text="Principles That Guide Us"
            variant="section"
            className="mb-6 text-white"
          />
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, idx) => (
            <FadeInView key={idx} delay={idx * 0.1}>
              <div className="text-center">
                <div className="mb-4 inline-flex rounded-2xl bg-brand-gold/10 p-4">
                  <value.icon className="h-8 w-8 text-brand-gold" />
                </div>
                <h3 className="mb-3 font-display text-xl font-bold">
                  {value.title}
                </h3>
                <p className="text-brand-cream/80">{value.description}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}
