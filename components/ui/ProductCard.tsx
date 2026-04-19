'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import SectionLabel from './SectionLabel'
import type { Product } from '@/lib/constants/products'

export interface ProductCardProps {
  /** Product data object */
  product: Product
  /** Additional CSS classes */
  className?: string
}

/**
 * ProductCard Component
 *
 * @description Premium product category card with full background image,
 * gradient overlay, and hover effects. Portrait 3:4 aspect ratio.
 *
 * Hover behaviors:
 * - Background image scales to 105%
 * - Overlay darkens
 * - "View Details" link slides up
 * - Teal accent line appears at bottom
 *
 * @example
 * <ProductCard product={tabletsProduct} />
 */
export default function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Gradient placeholders for products
  const placeholderStyles: Record<string, string> = {
    'tablets-capsules': 'from-[#0D7377] to-[#085041]',
    'sachets-powders': 'from-[#C9A84C] to-[#9A7A2E]',
    effervescents: 'from-[#1E293B] to-[#0A1628]',
  }

  const gradientClass =
    placeholderStyles[product.slug] || 'from-[#0D7377] to-[#085041]'

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        'shadow-card group relative block overflow-hidden rounded-2xl',
        'aspect-[3/4]',
        'transition-all duration-[250ms] ease-out',
        'hover:shadow-hover',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`View ${product.name} details`}
    >
      {/* Background - Solid Gradient Placeholder */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`} />
      </div>

      {/* Gradient Overlay - darkens on hover */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80',
          'transition-all duration-500',
          isHovered && 'to-black/90'
        )}
      />

      {/* Content - pinned to bottom with 24px padding */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        {/* Category Label */}
        <div className="mb-3">
          <SectionLabel variant="white">Product</SectionLabel>
        </div>

        {/* Product Name - 24px Playfair */}
        <h3 className="mb-2 font-display text-2xl font-bold text-white">
          {product.name}
        </h3>

        {/* Description - 14px, 2 lines max */}
        <p className="mb-4 line-clamp-2 text-sm text-white/80">
          {product.description}
        </p>

        {/* View Details Link - slides up on hover */}
        <div
          className={cn(
            'flex items-center gap-2 font-accent text-sm font-medium text-white',
            'transition-all duration-300',
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          )}
          aria-hidden="true"
        >
          <span>View Details</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>

      {/* Bottom Border Accent - appears on hover */}
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 h-1 bg-brand-teal',
          'transition-all duration-300',
          isHovered ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      />
    </Link>
  )
}
