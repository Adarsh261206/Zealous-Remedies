'use client'

import CounterAnimation from '@/components/animations/CounterAnimation'
import FadeInView from '@/components/animations/FadeInView'
import { cn } from '@/lib/utils/cn'

export interface TrustStatProps {
  /** Target number to count to */
  value: number
  /** Suffix after number ('+', '%', 'years', etc.) */
  suffix?: string
  /** Label below the number */
  label: string
  /** Optional description text */
  description?: string
  /** Animation delay in seconds */
  delay?: number
  /** Show vertical divider on right (desktop only) */
  showDivider?: boolean
  /** Additional CSS classes */
  className?: string
}

/**
 * TrustStat Component
 *
 * @description Animated statistic display with counter animation.
 * Shows large number (48px Playfair) with label and optional description.
 *
 * @example
 * <TrustStat
 *   value={15}
 *   suffix="+"
 *   label="Years Experience"
 *   delay={0.1}
 * />
 */
export default function TrustStat({
  value,
  suffix = '',
  label,
  description,
  delay = 0,
  showDivider = true,
  className,
}: TrustStatProps) {
  return (
    <FadeInView delay={delay} className={cn('relative', className)}>
      <div className="text-center">
        {/* Number with Counter Animation - 48px Playfair */}
        <div className="mb-2 font-display text-5xl font-bold">
          <CounterAnimation
            target={value}
            suffix={suffix}
            duration={2}
            className="text-brand-teal"
          />
        </div>

        {/* Label - 14px Inter */}
        <p className="mb-1 font-body text-sm text-brand-muted">{label}</p>

        {/* Optional Description - 12px */}
        {description && (
          <p className="text-xs text-brand-muted/70">{description}</p>
        )}
      </div>

      {/* Divider (hidden on mobile, shown on desktop) */}
      {showDivider && (
        <div
          className="absolute right-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-brand-border md:block"
          aria-hidden="true"
        />
      )}
    </FadeInView>
  )
}
