/**
 * Testimonials Component - PLACEHOLDER
 *
 * @description Customer testimonials section.
 * Currently hidden with display: none.
 *
 * TO ACTIVATE:
 * 1. Remove the 'hidden' className
 * 2. Replace placeholder data with real client testimonials
 * 3. Get proper permissions and approvals from clients
 */

import FadeInView from '@/components/animations/FadeInView'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import TestimonialCard from '@/components/ui/TestimonialCard'

export default function Testimonials() {
  // Replace with real testimonials
  const placeholderTestimonials = [
    {
      id: 1,
      quote: '[Client testimonial will appear here]',
      author: 'Dr. [Name]',
      position: 'Orthopedic Specialist',
      company: 'Mumbai',
    },
    {
      id: 2,
      quote: '[Client testimonial will appear here]',
      author: 'Mr./Ms. [Name]',
      position: 'Founder & CEO',
      company: '[Company Name]',
    },
    {
      id: 3,
      quote: '[Client testimonial will appear here]',
      author: 'Dr. [Name]',
      position: 'Healthcare Professional',
      company: '[Location]',
    },
  ]

  return (
    /* ACTIVATE_WHEN_READY: remove 'hidden' className */
    <section className="section-padding hidden bg-brand-cream">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Client Testimonials</SectionLabel>
          <AnimatedHeading
            text="What Our Partners Say"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            Hear from healthcare brands and professionals who trust Zealous
            Remedies for their manufacturing needs.
          </p>
        </FadeInView>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {placeholderTestimonials.map((testimonial, idx) => (
            <FadeInView key={testimonial.id} delay={idx * 0.1}>
              <TestimonialCard
                quote={testimonial.quote}
                author={testimonial.author}
                position={testimonial.position}
                company={testimonial.company}
              />
            </FadeInView>
          ))}
        </div>

        {/* Note for developers */}
        <div className="mt-12 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
          <p className="text-sm text-yellow-800">
            <strong>Developer Note:</strong> Replace placeholder testimonials
            with real client feedback. Ensure you have proper permissions and
            approvals before publishing.
          </p>
        </div>
      </div>
    </section>
  )
}
