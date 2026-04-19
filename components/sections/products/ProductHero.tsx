import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'

export default function ProductHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-brand-teal to-brand-teal-light text-white">
      <div className="container-custom">
        <FadeInView className="mx-auto max-w-4xl text-center">
          <SectionLabel className="text-brand-gold">Our Products</SectionLabel>
          <AnimatedHeading
            text="Comprehensive Dosage Form Solutions"
            variant="display"
            className="mb-6 text-white"
          />
          <p className="text-xl text-white/90">
            From concept to finished product, we manufacture a complete range of
            nutraceutical and ayurvedic dosage forms with pharmaceutical-grade
            precision.
          </p>
        </FadeInView>
      </div>
    </section>
  )
}
