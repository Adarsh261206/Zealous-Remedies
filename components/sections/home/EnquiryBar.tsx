'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

const ease = [0.16, 1, 0.3, 1] as const

export default function EnquiryBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.65, ease }}
      className="relative z-10 mt-2.5 px-6 md:mt-0 md:px-6"
    >
      <div className="flex flex-col gap-1.5 rounded-2xl bg-white p-3 shadow-[0_8px_32px_rgba(0,0,0,0.10),0_2px_8px_rgba(0,0,0,0.06)] md:flex-row md:items-center md:gap-0">
        {/* Field 1 */}
        <Link
          href="/contact"
          className="w-full flex-1 rounded-lg border-b border-[#f0f0ee] p-2.5 transition-all md:min-w-[200px] md:rounded-[10px] md:border-b-0 md:border-r md:p-[10px_18px]"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(13,115,119,0.02)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <div
            className="mb-0.5 text-[9px] uppercase tracking-[0.1em] text-[#999]"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Product Type
          </div>
          <div className="flex items-center gap-1">
            <span
              className="text-[13px] font-medium text-[#0A1628]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Select dosage form
            </span>
            <ChevronDown size={10} style={{ opacity: 0.35 }} />
          </div>
        </Link>

        {/* Field 2 */}
        <Link
          href="/contact"
          className="w-full flex-1 rounded-lg border-b border-[#f0f0ee] p-2.5 transition-all md:min-w-[200px] md:rounded-[10px] md:border-b-0 md:border-r md:p-[10px_18px]"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(13,115,119,0.02)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <div
            className="mb-0.5 text-[9px] uppercase tracking-[0.1em] text-[#999]"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Segment
          </div>
          <div className="flex items-center gap-1">
            <span
              className="text-[13px] font-medium text-[#0A1628]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Ortho / Gynec / Derma
            </span>
            <ChevronDown size={10} style={{ opacity: 0.35 }} />
          </div>
        </Link>

        {/* Field 3 */}
        <Link
          href="/contact"
          className="w-full flex-1 rounded-lg p-2.5 transition-all md:min-w-[200px] md:rounded-[10px] md:p-[10px_18px]"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(13,115,119,0.02)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <div
            className="mb-0.5 text-[9px] uppercase tracking-[0.1em] text-[#999]"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Quantity
          </div>
          <div className="flex items-center gap-1">
            <span
              className="text-[13px] font-medium text-[#0A1628]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Min. order quantity
            </span>
            <ChevronDown size={10} style={{ opacity: 0.35 }} />
          </div>
        </Link>

        {/* Button */}
        <Link
          href="/contact"
          className="mt-1.5 w-full whitespace-nowrap rounded-xl border-none bg-[#0D7377] px-7 py-3.5 text-center text-[13px] font-semibold tracking-[0.02em] text-white transition-all md:mt-0 md:w-auto md:rounded-xl md:px-7 md:py-3.5"
          style={{ fontFamily: 'var(--font-accent)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#0a5f62'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#0D7377'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Send Enquiry
        </Link>
      </div>
    </motion.div>
  )
}

