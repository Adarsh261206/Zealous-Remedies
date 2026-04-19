'use client'

import { useRef, ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export interface ParallaxSectionProps {
  /** Content to apply parallax effect to */
  children: ReactNode
  /** Parallax speed (-0.5 to 0.5, negative moves slower) */
  speed?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * ParallaxSection Component
 *
 * @description Creates depth with parallax scrolling effect.
 * Background or child elements move at different scroll speed.
 * Only activates on desktop (disabled on mobile for performance).
 *
 * Speed guide:
 * - -0.2: Subtle parallax (recommended)
 * - -0.5: Dramatic parallax
 * - 0.2: Reverse parallax (moves faster)
 *
 * @example
 * <ParallaxSection speed={-0.2}>
 *   <img src="/hero-bg.jpg" alt="" />
 * </ParallaxSection>
 */
export default function ParallaxSection({
  children,
  speed = -0.2,
  className,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Only enable on desktop (768px+)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? ['0%', '0%'] : ['0%', `${speed * 100}%`]
  )

  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}
