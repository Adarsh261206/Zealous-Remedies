'use client'

import { useRef, ElementType } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

export interface AnimatedHeadingProps {
  /** Heading text to animate */
  text: string
  /** Size and style variant */
  variant?: 'display' | 'section' | 'sub'
  /** Additional CSS classes */
  className?: string
  /** Words to highlight in teal italic */
  highlightWords?: string[]
  /** HTML heading element to render */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

/**
 * AnimatedHeading Component
 *
 * @description Heading with word-by-word reveal animation on scroll.
 * Splits text into words and staggers their appearance with 0.06s delay.
 *
 * @variant display - 56-80px Playfair Display for hero headings
 * @variant section - 36-48px Playfair Display for section headings (default)
 * @variant sub - 20-24px Inter for subheadings
 *
 * @example
 * <AnimatedHeading
 *   text="Precision Manufacturing for Health"
 *   variant="display"
 *   highlightWords={['Precision', 'Health']}
 * />
 */
export default function AnimatedHeading({
  text,
  variant = 'section',
  className,
  highlightWords = [],
  as = 'h2',
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const words = text.split(' ')
  const Component = as as ElementType

  const variantStyles = {
    // Typography scale enforcement
    display:
      'font-display text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-bold leading-tight',
    section:
      'font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight',
    sub: 'font-body text-xl md:text-2xl font-light leading-relaxed',
  }

  return (
    <Component
      ref={ref}
      className={cn(variantStyles[variant], 'text-brand-deep', className)}
    >
      {words.map((word, index) => {
        const isHighlighted = highlightWords.includes(word)

        return (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn('mr-2 inline-block', {
              'italic text-brand-teal': isHighlighted,
            })}
          >
            {word}
          </motion.span>
        )
      })}
    </Component>
  )
}
