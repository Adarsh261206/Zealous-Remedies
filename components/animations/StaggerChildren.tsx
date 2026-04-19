'use client'

import { Children, useRef, ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

export interface StaggerChildrenProps {
  /** Child elements to stagger */
  children: ReactNode
  /** Delay between each child animation in seconds */
  staggerDelay?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * StaggerChildren Component
 *
 * @description Wraps a list of children and staggers their reveal animations.
 * Each child fades up with 0.1s delay between items (configurable).
 *
 * @example
 * <StaggerChildren staggerDelay={0.15}>
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 *   <Card>Item 3</Card>
 * </StaggerChildren>
 */
export default function StaggerChildren({
  children,
  staggerDelay = 0.1,
  className,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  const childrenArray = Children.toArray(children)

  return (
    <div ref={ref} className={className}>
      {childrenArray.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{
            duration: 0.6,
            delay: index * staggerDelay,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}
