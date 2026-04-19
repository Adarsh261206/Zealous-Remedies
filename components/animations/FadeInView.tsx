'use client'

import { useRef, ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

export interface FadeInViewProps {
  /** Content to animate */
  children: ReactNode
  /** Animation delay in seconds */
  delay?: number
  /** Animation duration in seconds */
  duration?: number
  /** Direction of fade animation */
  direction?: 'up' | 'down' | 'left' | 'right'
  /** Additional CSS classes */
  className?: string
}

/**
 * FadeInView Component
 *
 * @description Wrapper that reveals children when they enter viewport.
 * Uses Framer Motion useInView hook with 15% threshold.
 * Animates once only (not on re-scroll).
 *
 * @example
 * <FadeInView direction="up" delay={0.2}>
 *   <h2>Content appears on scroll</h2>
 * </FadeInView>
 */
export default function FadeInView({
  children,
  delay = 0,
  duration = 0.6,
  direction = 'up',
  className,
}: FadeInViewProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  const directions = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: 40 },
    right: { x: -40 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...directions[direction] }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Spring-like ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
