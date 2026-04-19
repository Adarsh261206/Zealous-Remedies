import Link from 'next/link'
import { ArrowRight, Target, Users, Lightbulb } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import Card from '@/components/ui/Card'

export default function AboutSnapshot() {
  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Pharmaceutical-grade accuracy in every formulation',
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'Collaborative approach to bring your vision to life',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Cutting-edge technology and research-driven solutions',
    },
  ]

  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <FadeInView>
            <SectionLabel>About Zealous Remedies</SectionLabel>
            <AnimatedHeading
              text="Crafting Health Solutions with Scientific Precision"
              variant="section"
              className="mb-6"
            />
            <p className="mb-6 text-lg text-brand-muted">
              Based in Mumbai, Zealous Remedies is a WHO-GMP certified contract
              manufacturer specializing in premium nutraceutical and ayurvedic
              products. Our state-of-the-art facility combines traditional
              wisdom with modern technology.
            </p>
            <p className="mb-8 text-lg text-brand-muted">
              With over 20 years of expertise, we partner with brands to deliver
              exceptional quality products across multiple therapeutic segments.
            </p>
            <Link
              href="/about"
              className="transition-base inline-flex items-center gap-2 font-accent font-semibold text-brand-teal hover:gap-3"
            >
              Learn Our Story <ArrowRight className="h-5 w-5" />
            </Link>
          </FadeInView>

          <FadeInView delay={0.2}>
            <div className="grid gap-6">
              {values.map((value, idx) => (
                <Card key={idx} hover>
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-brand-teal/10 p-3">
                      <value.icon className="h-6 w-6 text-brand-teal" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-display text-xl font-bold text-brand-deep">
                        {value.title}
                      </h3>
                      <p className="text-brand-muted">{value.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
