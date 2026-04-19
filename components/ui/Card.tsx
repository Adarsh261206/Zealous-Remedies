import { ReactNode, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Card content */
  children: ReactNode
  /** Additional CSS classes */
  className?: string
  /** Enable hover lift effect */
  hover?: boolean
  /** Padding size variant */
  padding?: 'sm' | 'md' | 'lg'
}

/**
 * Card Component
 *
 * @description Container component with rounded corners, border, and optional hover effect.
 * Uses brand-surface background and 16px border-radius.
 *
 * @example
 * <Card hover>
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </Card>
 *
 * @example
 * <Card padding="lg" className="max-w-md">
 *   Content with large padding
 * </Card>
 */
export default function Card({
  children,
  className,
  hover = false,
  padding = 'md',
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        // Base styles - 16px border-radius, card shadow
        'shadow-card rounded-2xl border border-brand-border bg-brand-surface',
        {
          // Padding variants (4px spacing system)
          'p-4': padding === 'sm', // 16px
          'p-6': padding === 'md', // 24px
          'p-8': padding === 'lg', // 32px
        },
        // Hover effect
        hover && 'transition-smooth hover:shadow-hover hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
