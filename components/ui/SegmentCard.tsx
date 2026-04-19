import Link from 'next/link'
import { ArrowRight, Bone, Heart, Sparkles, User } from 'lucide-react'
import Card from './Card'
import type { Segment } from '@/lib/constants/segments'

export interface SegmentCardProps {
  /** Healthcare segment data */
  segment: Segment
}

// Icon mapping for each segment
const segmentIcons: Record<string, React.ElementType> = {
  ortho: Bone,
  gynec: Heart,
  derma: Sparkles,
  beautician: User,
}

// Color mapping for each segment
const segmentColors: Record<string, string> = {
  ortho: 'border-blue-500',
  gynec: 'border-pink-500',
  derma: 'border-purple-500',
  beautician: 'border-amber-500',
}

/**
 * SegmentCard Component
 *
 * @description Healthcare segment display card showing name, description,
 * and key products with link to segment detail page.
 *
 * @example
 * <SegmentCard segment={orthoSegment} />
 */
export default function SegmentCard({ segment }: SegmentCardProps) {
  const Icon = segmentIcons[segment.slug] || Bone
  const borderColor = segmentColors[segment.slug] || 'border-brand-teal'

  return (
    <Card hover className={`flex h-full flex-col border-l-4 ${borderColor}`}>
      {/* Icon and Segment Name */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-brand-teal/10 p-2">
            <Icon className="h-5 w-5 text-brand-teal" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl font-bold text-brand-deep">
            {segment.name}
          </h3>
        </div>
      </div>

      {/* Description - 16px Inter */}
      <p className="mb-6 flex-grow text-brand-muted">{segment.description}</p>

      {/* Key Products List */}
      <div className="mb-6 space-y-2">
        <p className="font-accent text-sm font-medium text-brand-slate">
          Key Products:
        </p>
        <ul className="space-y-1 text-sm text-brand-muted">
          {segment.keyProducts.slice(0, 3).map((product, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 text-brand-teal" aria-hidden="true">
                •
              </span>
              <span>{product}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Link to Detail Page */}
      <Link
        href={`/segments/${segment.slug}`}
        className="inline-flex items-center gap-2 font-accent font-medium text-brand-teal transition-all duration-[250ms] ease-out hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
      >
        Explore Segment <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Card>
  )
}
