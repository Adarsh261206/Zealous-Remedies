'use client'

import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export default function BottomTrustCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.75, ease }}
      className="mt-2.5 grid grid-cols-1 gap-3 px-6 md:grid-cols-[1fr_auto_1fr]"
    >
      {/* LEFT CARD - Recent Manufacture */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8, ease }}
        className="flex items-center gap-3 rounded-[14px] bg-white p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
      >
        {/* Icon Placeholder */}
        <div
          className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-[10px]"
          style={{
            background: 'linear-gradient(135deg, #0D7377, #085041)',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18" />
            <path d="M15 3v18" />
          </svg>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div
            className="text-[9px] uppercase text-[#999]"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Latest Batch
          </div>
          <div
            className="mt-0.5 text-[13px] font-medium text-[#0A1628]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Nutraceutical Tablets
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span
              className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-0.5 text-[8px] text-[#16a34a]"
              style={{ fontFamily: 'var(--font-accent)' }}
            >
              GMP Certified
            </span>
            <span
              className="rounded-full border border-[#bae6fd] bg-[#f0f9ff] px-2 py-0.5 text-[8px] text-[#0369a1]"
              style={{ fontFamily: 'var(--font-accent)' }}
            >
              Lab Tested
            </span>
          </div>
        </div>
      </motion.div>

      {/* CENTER ELEMENT - Brand Logo Block */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.85, ease }}
        className="hidden whitespace-nowrap rounded-[14px] bg-white px-6 py-4 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:block"
      >
        <div
          className="text-sm italic text-[#0A1628]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Zealous Remedies
        </div>
        <div
          className="mt-1 text-[9px] text-[#999]"
          style={{ fontFamily: 'var(--font-accent)' }}
        >
          Contract Manufacturer · Mumbai
        </div>
      </motion.div>

      {/* RIGHT CARD - Global Presence */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9, ease }}
        className="rounded-[14px] bg-white p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
      >
        <div
          className="mb-1.5 text-[9px] uppercase text-[#999]"
          style={{ fontFamily: 'var(--font-accent)' }}
        >
          Export Ready
        </div>
        <div
          className="text-xs font-medium leading-[1.4] text-[#0A1628]"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          WHO-GMP certified for international markets
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            { color: '#0D7377', label: 'Domestic' },
            { color: '#C9A84C', label: 'Export' },
            { color: '#9B59B6', label: 'Private Label' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1">
              <div
                className="h-[5px] w-[5px] rounded-full"
                style={{ background: item.color }}
              />
              <span
                className="text-[9px] text-[#666]"
                style={{ fontFamily: 'var(--font-accent)' }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

