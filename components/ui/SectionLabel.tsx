import { ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

export interface SectionLabelProps {
  /** Label text */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
  /** Color variant for different backgrounds */
  variant?: 'default' | 'white'
}

/**
 * SectionLabel Component
 *
 * @description Small uppercase label with accent line, appears above section headings.
 * Uses 12px text (xs) with 0.12em letter-spacing and 24px accent line.
 *
 * @variant default - Teal color for light backgrounds
 * @variant white - White color for dark backgrounds
 *
 * @example
 * <SectionLabel>About Us</SectionLabel>
 *
 * @example
 * <SectionLabel variant="white">Our Products</SectionLabel>
 */
export default function SectionLabel({
  children,
  className,
  variant = 'default',
}: SectionLabelProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Accent line - 24px width, 2px height */}
      <div
        className={cn('h-0.5 w-6', {
          'bg-brand-teal': variant === 'default',
          'bg-white': variant === 'white',
        })}
        aria-hidden="true"
      />
      {/* Label text - 12px, uppercase, tracked */}
      <span
        className={cn(
          'font-accent text-xs font-semibold uppercase tracking-[0.12em]',
          {
            'text-brand-teal': variant === 'default',
            'text-white': variant === 'white',
          }
        )}
      >
        {children}
      </span>
    </div>
  )
}
