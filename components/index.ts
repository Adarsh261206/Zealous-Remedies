/**
 * Zealous Remedies Component Library
 *
 * Complete component registry with named exports.
 * All components follow the design system with consistent spacing,
 * typography, colors, and animations.
 */

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================

export { default as FadeInView } from './animations/FadeInView'
export { default as StaggerChildren } from './animations/StaggerChildren'
export { default as CounterAnimation } from './animations/CounterAnimation'
export { default as MagneticWrapper } from './animations/MagneticWrapper'
export { default as ParallaxSection } from './animations/ParallaxSection'

// ============================================================================
// UI COMPONENTS
// ============================================================================

export { default as Button } from './ui/Button'
export { default as Card } from './ui/Card'
export { default as Badge } from './ui/Badge'
export { default as SectionLabel } from './ui/SectionLabel'
export { default as AnimatedHeading } from './ui/AnimatedHeading'
export { default as TrustStat } from './ui/TrustStat'
export { default as CertificationBadge } from './ui/CertificationBadge'
export { default as ProductCard } from './ui/ProductCard'
export { default as LabReportCard } from './ui/LabReportCard'
export { default as SegmentCard } from './ui/SegmentCard'
export { default as TestimonialCard } from './ui/TestimonialCard'
export { default as WhatsAppButton } from './ui/WhatsAppButton'
export { default as PageLoader } from './ui/PageLoader'
export {
  Skeleton,
  SkeletonText,
  SkeletonCard,
  SkeletonBadge,
  SkeletonLabReport,
} from './ui/Skeleton'

// ============================================================================
// LAYOUT COMPONENTS
// ============================================================================

export { default as Navbar } from './layout/Navbar'
export { default as Footer } from './layout/Footer'
export { default as MobileMenu } from './layout/MobileMenu'
export { default as LayoutWrapper } from './layout/LayoutWrapper'

// ============================================================================
// PROVIDER COMPONENTS
// ============================================================================

export { default as AnimationProvider } from './providers/AnimationProvider'

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type { ButtonProps } from './ui/Button'
export type { CardProps } from './ui/Card'
export type { BadgeProps } from './ui/Badge'
export type { SectionLabelProps } from './ui/SectionLabel'
export type { AnimatedHeadingProps } from './ui/AnimatedHeading'
export type { TrustStatProps } from './ui/TrustStat'
export type { CertificationBadgeProps } from './ui/CertificationBadge'
export type { ProductCardProps } from './ui/ProductCard'
export type { LabReportCardProps, LabReport } from './ui/LabReportCard'
export type { SegmentCardProps } from './ui/SegmentCard'
export type { TestimonialCardProps } from './ui/TestimonialCard'
