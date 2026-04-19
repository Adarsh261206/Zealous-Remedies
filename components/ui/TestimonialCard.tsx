import { Quote } from 'lucide-react'
import Card from './Card'

export interface TestimonialCardProps {
  /** Testimonial quote text */
  quote: string
  /** Author name */
  author: string
  /** Author job title */
  position: string
  /** Author company */
  company: string
}

/**
 * TestimonialCard Component
 *
 * @description Customer testimonial display with quote icon, text, and attribution.
 *
 * @example
 * <TestimonialCard
 *   quote="Exceptional quality and service. Highly recommended!"
 *   author="Dr. Rajesh Kumar"
 *   position="CEO"
 *   company="HealthCare Pvt Ltd"
 * />
 */
export default function TestimonialCard({
  quote,
  author,
  position,
  company,
}: TestimonialCardProps) {
  return (
    <Card className="flex h-full flex-col">
      {/* Quote Icon - 40px gold */}
      <Quote className="mb-4 h-10 w-10 text-brand-gold" aria-hidden="true" />

      {/* Quote Text - 16px italic */}
      <blockquote className="mb-6 flex-grow italic text-brand-slate">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* Attribution */}
      <div>
        <p className="font-display font-semibold text-brand-deep">{author}</p>
        <p className="text-sm text-brand-muted">
          {position}, {company}
        </p>
      </div>
    </Card>
  )
}
