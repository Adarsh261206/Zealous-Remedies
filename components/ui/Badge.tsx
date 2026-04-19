import { ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

export interface BadgeProps {
  /** Badge content */
  children: ReactNode
  /** Visual style variant */
  variant?: 'default' | 'teal' | 'gold' | 'outline'
  /** Additional CSS classes */
  className?: string
}

/**
 * Badge Component
 *
 * @description Small pill-shaped label for status, categories, or metadata.
 * Uses 12px text (xs) with rounded-full shape.
 *
 * @variant default - Gray background (default)
 * @variant teal - Teal background for active/primary states
 * @variant gold - Gold background for premium indicators
 * @variant outline - Transparent with border
 *
 * @example
 * <Badge variant="teal">New</Badge>
 * <Badge variant="gold">Premium</Badge>
 */
export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        // Base styles - 12px text, 4px spacing system
        'inline-flex items-center rounded-full px-3 py-1',
        'font-accent text-xs font-medium',
        {
          'bg-brand-slate/10 text-brand-slate': variant === 'default',
          'bg-brand-teal/10 text-brand-teal': variant === 'teal',
          'bg-brand-gold/10 text-brand-gold': variant === 'gold',
          'border border-brand-border bg-transparent text-brand-muted':
            variant === 'outline',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
