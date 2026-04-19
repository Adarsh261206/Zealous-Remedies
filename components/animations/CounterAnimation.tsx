'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export interface CounterAnimationProps {
  /** Target number to count to */
  target: number
  /** Suffix after number ('+', '%', etc.) */
  suffix?: string
  /** Prefix before number */
  prefix?: string
  /** Animation duration in seconds */
  duration?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * CounterAnimation Component
 *
 * @description Animated number counter for trust stats and metrics.
 * Counts from 0 to target value when scrolled into view.
 * Uses requestAnimationFrame for smooth 60fps counting.
 *
 * @example
 * <CounterAnimation
 *   target={500}
 *   suffix="+"
 *   duration={2}
 *   className="text-4xl font-bold"
 * />
 */
export default function CounterAnimation({
  target,
  suffix = '',
  prefix = '',
  duration = 2,
  className,
}: CounterAnimationProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current) return

    hasAnimated.current = true
    let startTime: number | null = null
    const startValue = 0

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min(
        (currentTime - startTime) / (duration * 1000),
        1
      )

      // Ease-out quartic curve for smooth deceleration
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(
        easeOutQuart * (target - startValue) + startValue
      )

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [target, duration, isInView])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}
