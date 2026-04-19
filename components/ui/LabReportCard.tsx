'use client'

import { useState } from 'react'
import { ExternalLink, Microscope, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import Button from './Button'

export interface LabReport {
  /** Report title/product name */
  title: string
  /** Testing laboratory name */
  lab: string
  /** Type of testing performed */
  type: 'Microbiological' | 'Safety' | 'Quality'
  /** Test result */
  result: 'PASS' | 'COMPLIANT'
  /** Issue date */
  date?: string
  /** Lab reference number */
  labReference?: string
  /** PDF or image URL */
  pdfUrl: string
}

export interface LabReportCardProps {
  /** Lab report data */
  report: LabReport
  /** Additional CSS classes */
  className?: string
}

/**
 * LabReportCard Component - Enhanced Trust Version
 *
 * @description Professional regulatory document card with clinical white design.
 * Displays test results, lab credentials, and download options.
 * Designed to feel like a "Quality Evidence Hub" for B2B buyers.
 */
export default function LabReportCard({
  report,
  className,
}: LabReportCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const typeColors = {
    Microbiological: {
      bar: 'bg-green-500',
      badge: 'bg-green-50 text-green-700 border-green-200',
    },
    Safety: {
      bar: 'bg-brand-gold',
      badge: 'bg-brand-gold/10 text-brand-gold border-brand-gold/30',
    },
    Quality: {
      bar: 'bg-brand-teal',
      badge: 'bg-brand-teal/10 text-brand-teal border-brand-teal/30',
    },
  }

  const handleViewOnline = () => {
    window.open(report.pdfUrl, '_blank')
  }

  return (
    <div
      className={cn(
        // Base styles - clinical white with structured layout
        'shadow-card relative overflow-hidden rounded-xl border bg-white',
        'transition-all duration-[250ms] ease-out',
        isHovered
          ? 'shadow-hover -translate-y-1 border-green-500'
          : 'border-brand-border',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Colored Header Bar */}
      <div
        className={cn('h-1', typeColors[report.type].bar)}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="p-6">
        {/* Lab Logo Area */}
        <div className="mb-4 flex items-center gap-2 border-b border-brand-border pb-4">
          <Microscope className="h-4 w-4 text-brand-teal" aria-hidden="true" />
          <span className="font-accent text-xs font-semibold uppercase tracking-wider text-brand-teal">
            {report.lab}
          </span>
        </div>

        {/* Report Metadata - Structured Layout */}
        <div className="mb-6 space-y-3">
          {/* Product Tested */}
          <div className="flex items-start gap-2">
            <span className="min-w-[100px] font-accent text-xs font-medium uppercase tracking-wide text-brand-muted">
              Product Tested:
            </span>
            <span className="flex-1 text-sm font-medium text-brand-deep">
              {report.title}
            </span>
          </div>

          {/* Test Category */}
          <div className="flex items-start gap-2">
            <span className="min-w-[100px] font-accent text-xs font-medium uppercase tracking-wide text-brand-muted">
              Test Category:
            </span>
            <span
              className={cn(
                'inline-block rounded-lg border px-2.5 py-1 font-accent text-xs font-medium',
                typeColors[report.type].badge
              )}
            >
              {report.type}
            </span>
          </div>

          {/* Result */}
          <div className="flex items-start gap-2">
            <span className="min-w-[100px] font-accent text-xs font-medium uppercase tracking-wide text-brand-muted">
              Result:
            </span>
            <div className="flex items-center gap-1.5">
              <CheckCircle
                className="h-4 w-4 text-green-600"
                aria-hidden="true"
              />
              <span className="text-sm font-bold text-green-600">
                {report.result}
              </span>
            </div>
          </div>

          {/* Report Date */}
          {report.date && (
            <div className="flex items-start gap-2">
              <span className="min-w-[100px] font-accent text-xs font-medium uppercase tracking-wide text-brand-muted">
                Report Date:
              </span>
              <span className="text-sm text-brand-slate">
                {new Date(report.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          )}

          {/* Lab Reference */}
          {report.labReference && (
            <div className="flex items-start gap-2">
              <span className="min-w-[100px] font-accent text-xs font-medium uppercase tracking-wide text-brand-muted">
                Lab Reference:
              </span>
              <span className="font-mono text-sm text-brand-slate">
                {report.labReference}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 border-t border-brand-border pt-4">
          <Button
            variant="primary"
            size="sm"
            onClick={handleViewOnline}
            icon={<ExternalLink className="h-4 w-4" />}
            iconPosition="right"
            className="flex-1"
          >
            View Report
          </Button>
        </div>
      </div>
    </div>
  )
}
