import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'

export default function StorySection() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl">
          <FadeInView className="mb-12 text-center">
            <SectionLabel>Our Story</SectionLabel>
            <AnimatedHeading
              text="Building Health, One Product at a Time"
              variant="section"
              className="mb-6"
            />
          </FadeInView>

          <FadeInView delay={0.2}>
            <div className="prose prose-lg max-w-none">
              <p className="mb-6 text-lg text-brand-muted">
                Founded in Mumbai with a vision to bridge traditional ayurvedic
                wisdom and modern pharmaceutical excellence, Zealous Remedies
                has grown into one of India&apos;s most trusted contract
                manufacturers in the nutraceutical space.
              </p>
              <p className="mb-6 text-lg text-brand-muted">
                Our journey began with a simple belief: that quality healthcare
                products should be accessible, scientifically validated, and
                manufactured with uncompromising standards. Today, we partner
                with over 50 brands across India, helping them bring their
                health and wellness visions to life.
              </p>
              <p className="text-lg text-brand-muted">
                With WHO-GMP certification and state-of-the-art manufacturing
                facilities, we continue to set new benchmarks in quality,
                innovation, and customer partnership.
              </p>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
