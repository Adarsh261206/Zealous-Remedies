'use client'

import { Award } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { Certification } from '@/lib/constants/certifications'

export interface CertificationBadgeProps {
  /** Certification data object */
  cert: Certification
  /** Display variant */
  variant?: 'compact' | 'card'
  /** Optional click handler */
  onClick?: () => void
}

/**
 * CertificationBadge Component
 *
 * @description Displays certification information in compact pill or card format.
 *
 * @variant compact - 32px pill with icon and name (for navbar/footer)
 * @variant card - 200x240px card with logo, name, and details (for certifications page)
 *
 * @example
 * <CertificationBadge cert={whoGmp} variant="compact" />
 *
 * @example
 * <CertificationBadge cert={iso} variant="card" onClick={handleClick} />
 */
export default function CertificationBadge({
  cert,
  variant = 'compact',
  onClick,
}: CertificationBadgeProps) {
  if (variant === 'compact') {
    return (
      <button
        type="button"
        className={cn(
          // Base styles - 32px height, 8px border-radius
          'inline-flex h-8 items-center gap-2 px-3 py-1.5',
          'rounded-full border border-brand-teal/30',
          'font-accent text-xs font-medium text-brand-teal',
          'transition-colors duration-[250ms] ease-out',
          onClick &&
            'cursor-pointer hover:bg-brand-teal/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal'
        )}
        onClick={onClick}
        disabled={!onClick}
        aria-label={`${cert.name} certification`}
      >
        <Award className="h-3 w-3" aria-hidden="true" />
        <span>{cert.name}</span>
      </button>
    )
  }

  // Card variant - 200x240px
  return (
    <div
      className={cn(
        // Base styles - 16px border-radius, card shadow
        'shadow-card h-60 w-full rounded-2xl border border-brand-border bg-white',
        'flex flex-col items-center p-6 text-center',
        'transition-all duration-[250ms] ease-out',
        'hover:shadow-hover hover:-translate-y-1 hover:border-brand-teal',
        onClick &&
          'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal'
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {/* Cert Logo/Seal - 80px container */}
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-teal/10">
        {cert.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cert.imageUrl}
            alt=""
            className="h-16 w-16 object-contain"
            aria-hidden="true"
          />
        ) : (
          <Award className="h-10 w-10 text-brand-teal" aria-hidden="true" />
        )}
      </div>

      {/* Cert Name - 18px Playfair */}
      <h3 className="mb-2 font-display text-lg font-bold text-brand-deep">
        {cert.name}
      </h3>

      {/* Issuing Body - 12px */}
      <p className="mb-2 text-xs text-brand-muted">{cert.issuingBody}</p>

      {/* Scope Description - 13px */}
      <p className="flex-grow text-[13px] leading-relaxed text-brand-muted">
        {cert.scope}
      </p>

      {/* Year Badge */}
      <div className="mt-auto pt-3">
        <span className="inline-block rounded-full bg-brand-gold/10 px-3 py-1 font-accent text-xs font-medium text-brand-gold">
          {cert.year}
        </span>
      </div>
    </div>
  )
}
