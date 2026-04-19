import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  /** Additional CSS classes */
  className?: string
}

/**
 * Skeleton Component
 *
 * @description Animated shimmer effect for loading states.
 * Pure CSS animation with moving highlight.
 *
 * @example
 * <Skeleton className="h-4 w-32" />
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-shimmer rounded bg-gradient-to-r from-brand-border via-brand-slate/10 to-brand-border bg-[length:200%_100%]',
        className
      )}
      aria-hidden="true"
    />
  )
}

/**
 * SkeletonText Component
 *
 * @description Skeleton for text content with multiple lines.
 */
export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number
  className?: string
}) {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-4', i === lines - 1 ? 'w-3/4' : 'w-full')}
        />
      ))}
    </div>
  )
}

/**
 * SkeletonCard Component
 *
 * @description Skeleton for card components.
 */
export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-brand-border bg-white p-6',
        className
      )}
    >
      <Skeleton className="mb-4 h-6 w-3/4" />
      <SkeletonText lines={3} />
      <div className="mt-6 flex gap-3">
        <Skeleton className="h-10 w-24 rounded-lg" />
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>
    </div>
  )
}

/**
 * SkeletonBadge Component
 *
 * @description Skeleton for badge/pill components.
 */
export function SkeletonBadge({ className }: SkeletonProps) {
  return <Skeleton className={cn('h-6 w-20 rounded-full', className)} />
}

/**
 * SkeletonLabReport Component
 *
 * @description Skeleton specifically for lab report cards.
 */
export function SkeletonLabReport() {
  return (
    <div className="rounded-xl border border-brand-border bg-white p-6">
      {/* Header bar */}
      <Skeleton className="mb-6 h-1 w-full" />

      {/* Lab name */}
      <div className="mb-4 flex items-center gap-2 border-b border-brand-border pb-4">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-3 w-32" />
      </div>

      {/* Metadata rows */}
      <div className="mb-6 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-6 w-28 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 border-t border-brand-border pt-4">
        <Skeleton className="h-9 flex-1 rounded-lg" />
        <Skeleton className="h-9 flex-1 rounded-lg" />
      </div>
    </div>
  )
}
