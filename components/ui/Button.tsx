'use client'

import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import MagneticWrapper from '@/components/animations/MagneticWrapper'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold'
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Optional icon element */
  icon?: ReactNode
  /** Icon position relative to text */
  iconPosition?: 'left' | 'right'
  /** If provided, renders as Link instead of button */
  href?: string
  /** Shows loading spinner and disables interaction */
  loading?: boolean
  /** Enables magnetic hover effect (primary variant only) */
  magnetic?: boolean
  /** Shows arrow icon on hover */
  showArrowOnHover?: boolean
}

/**
 * Button Component
 *
 * @description Primary interactive element with 4 visual variants and 3 sizes.
 * Supports loading states, icons, and magnetic hover effects.
 *
 * @variant primary - Gradient teal background, white text (default)
 * @variant secondary - Transparent with teal border
 * @variant ghost - Transparent, no border
 * @variant gold - Gold background for premium CTAs
 *
 * @example
 * <Button variant="primary" size="lg" magnetic>
 *   Get Started
 * </Button>
 *
 * @example
 * <Button variant="secondary" icon={<Icon />} loading>
 *   Submit
 * </Button>
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      children,
      icon,
      iconPosition = 'left',
      href,
      loading = false,
      disabled = false,
      magnetic = false,
      showArrowOnHover = false,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      // Base styles
      'inline-flex items-center justify-center gap-2',
      'font-accent font-medium',
      'transition-all duration-[250ms] ease-out',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
      'active:scale-[0.97]',
      {
        // Variants
        'bg-gradient-to-r from-brand-teal to-brand-teal-light text-white hover:from-brand-teal-light hover:to-brand-teal hover:-translate-y-0.5 shadow-card hover:shadow-hover':
          variant === 'primary',
        'bg-transparent border-[1.5px] border-brand-teal text-brand-teal hover:bg-brand-teal/8 hover:-translate-y-px':
          variant === 'secondary',
        'bg-transparent text-brand-muted hover:text-brand-teal':
          variant === 'ghost',
        'bg-brand-gold text-white hover:bg-brand-gold-light hover:-translate-y-0.5 shadow-card hover:shadow-hover':
          variant === 'gold',
        // Sizes (using 4px spacing system)
        'text-xs px-5 py-2.5 rounded-lg': size === 'sm', // 20px, 10px
        'text-[15px] px-7 py-3.5 rounded-lg': size === 'md', // 28px, 14px
        'text-base px-9 py-4 rounded-lg': size === 'lg', // 36px, 16px
      },
      className
    )

    const content = (
      <>
        {loading && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        {!loading && icon && iconPosition === 'left' && (
          <span aria-hidden="true">{icon}</span>
        )}
        <span>{children}</span>
        {!loading && icon && iconPosition === 'right' && (
          <span aria-hidden="true">{icon}</span>
        )}
        {!loading && showArrowOnHover && (
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </>
    )

    const buttonElement = href ? (
      <Link
        href={href}
        className={cn(baseStyles, 'group')}
        aria-disabled={disabled || loading}
      >
        {content}
      </Link>
    ) : (
      <button
        ref={ref}
        type={type}
        className={cn(baseStyles, 'group')}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {content}
      </button>
    )

    if (magnetic && variant === 'primary' && !disabled && !loading) {
      return <MagneticWrapper strength={0.3}>{buttonElement}</MagneticWrapper>
    }

    return buttonElement
  }
)

Button.displayName = 'Button'

export default Button
