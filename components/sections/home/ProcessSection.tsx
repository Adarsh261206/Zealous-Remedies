import { Lightbulb, FlaskConical, Package, Microscope, Truck } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'

export default function ProcessSection() {
  const steps = [
    {
      icon: Lightbulb,
      number: '01',
      title: 'Consultation',
      description: 'Understand your requirements and formulation goals',
    },
    {
      icon: FlaskConical,
      number: '02',
      title: 'Formulation',
      description: 'Develop and test optimal product formulations',
    },
    {
      icon: Package,
      number: '03',
      title: 'Manufacturing',
      description: 'Produce with pharmaceutical-grade precision',
    },
    {
      icon: Microscope,
      number: '04',
      title: 'Lab Validation',
      description: 'Third-party testing for quality assurance',
    },
    {
      icon: Truck,
      number: '05',
      title: 'Delivery',
      description: 'Quality-checked products delivered on time',
    },
  ]

  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Our Process</SectionLabel>
          <AnimatedHeading
            text="From Concept to Delivery"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            A streamlined, collaborative process ensuring your product vision
            becomes reality with uncompromising quality.
          </p>
        </FadeInView>

        {/* Horizontal Timeline Layout */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-0 right-0 top-[60px] hidden h-0.5 bg-brand-teal/20 lg:block" />
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, idx) => (
              <FadeInView key={idx} delay={idx * 0.1}>
                <div className="relative">
                  {/* Step Number Circle */}
                  <div className="relative z-10 mx-auto mb-6 flex h-[120px] w-[120px] items-center justify-center rounded-full border-4 border-white bg-brand-teal shadow-lg">
                    <step.icon className="h-12 w-12 text-white" />
                  </div>
                  
                  <div className="text-center">
                    <div className="mb-2 font-accent text-sm font-bold text-brand-teal">
                      STEP {step.number}
                    </div>
                    <h3 className="mb-3 font-display text-xl font-bold text-brand-deep">
                      {step.title}
                    </h3>
                    <p className="text-sm text-brand-muted">{step.description}</p>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
