'use client'

import { useRef, useState, useEffect, ReactNode } from 'react'
import { motion } from 'framer-motion'

export interface MagneticWrapperProps {
  /** Element to apply magnetic effect to */
  children: ReactNode
  /** Magnetic pull strength (0-1, default 0.3) */
  strength?: number
  /** Additional CSS classes */
  className?: string
}

/**
 * MagneticWrapper Component
 *
 * @description Makes any element have a magnetic hover effect.
 * Element translates toward cursor by percentage of distance.
 * Springs back to origin on mouse leave.
 * Disabled on touch devices for performance.
 *
 * Physics:
 * - Strength: 0.3 (30% of distance to cursor)
 * - Spring: stiffness 150, damping 15
 *
 * @example
 * <MagneticWrapper strength={0.3}>
 *   <Button>Hover me</Button>
 * </MagneticWrapper>
 */
export default function MagneticWrapper({
  children,
  strength = 0.3,
  className,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    // Detect touch device
    setIsTouchDevice(window.matchMedia('(hover: none)').matches)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isTouchDevice) return

    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()

    const centerX = left + width / 2
    const centerY = top + height / 2

    const x = (clientX - centerX) * strength
    const y = (clientY - centerY) * strength

    setPosition({ x, y })
  }

  const handleMouseLeave = () => {
    if (isTouchDevice) return
    setPosition({ x: 0, y: 0 })
  }

  // If touch device, just render children without animation
  if (isTouchDevice) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
