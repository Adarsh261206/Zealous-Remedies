'use client'

import { motion } from 'framer-motion'
import { Award, FlaskConical } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1] as const

export default function HeroCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.05, ease }}
      className="mb-3 min-h-[560px] overflow-hidden rounded-3xl md:rounded-[24px]"
      style={{
        background: '#0A1628',
        position: 'relative',
      }}
    >
      {/* Noise Texture Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.025,
          pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Horizontal Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize: '100% 72px',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Top Accent Line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background:
            'linear-gradient(to right, transparent, rgba(13,115,119,0.4), transparent)',
          zIndex: 5,
        }}
      />

      {/* Hero Main Body */}
      <div className="relative grid min-h-[560px] grid-cols-1 md:grid-cols-[58fr_42fr]">
        {/* LEFT COLUMN - MASSIVE TYPOGRAPHY */}
        <div className="relative z-[3] flex flex-col justify-between p-7 md:p-10 lg:p-[52px_40px]">
          {/* Eyebrow Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
            className="mb-4 flex items-center gap-2"
          >
            <div className="h-[5px] w-[5px] rounded-full bg-brand-teal" />
            <span
              className="text-[9px] uppercase tracking-[0.14em]"
              style={{
                fontFamily: 'var(--font-accent)',
                color: 'rgba(255,255,255,0.45)',
              }}
            >
              Mumbai, India · Est. 2003
            </span>
          </motion.div>

          {/* MASSIVE HEADING */}
          <div className="mb-4">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
              className="block text-[clamp(32px,8.5vw,88px)] font-bold leading-[0.92] tracking-[-0.035em]"
              style={{
                fontFamily: 'var(--font-accent)',
                color: 'rgba(255,255,255,0.92)',
              }}
            >
              MANUFACTURE
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease }}
              className="block text-[clamp(32px,8.5vw,88px)] font-bold leading-[0.92] tracking-[-0.035em]"
              style={{
                fontFamily: 'var(--font-accent)',
                color: 'rgba(255,255,255,0.92)',
              }}
            >
              YOUR IDEAL
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.29, ease }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span
                className="inline-block rounded-lg px-3 py-0.5 text-[clamp(32px,8.5vw,88px)] font-bold leading-none tracking-[-0.035em] text-white md:rounded-[10px] md:px-5"
                style={{
                  fontFamily: 'var(--font-accent)',
                  background: '#0D7377',
                }}
              >
                FORMULATION
              </span>
              {/* Blinking Cursor */}
              <span
                className="ml-1.5 inline-block h-[clamp(28px,5.5vw,74px)] w-[3px] animate-[blink_1.1s_ease-in-out_infinite] rounded-sm align-middle"
                style={{ background: '#C9A84C' }}
              />
            </motion.div>
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
            className="mb-5 mt-3 max-w-[420px] text-sm leading-[1.7] md:text-[15px]"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'rgba(255,255,255,0.65)',
              fontWeight: 400,
            }}
          >
            WHO-GMP & ISO 9001:2015 certified. Tablets, capsules, sachets,
            protein powders & effervescents for ortho, gynec, derma and
            beautician segments.
          </motion.p>

          {/* Cert Pills Row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease }}
            className="flex flex-wrap gap-1.5"
          >
            {['GMP', 'ISO', 'FSSAI'].map((cert, i) => (
              <motion.span
                key={cert}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.05, ease }}
                className="rounded-full px-3 py-1 text-[9px] tracking-[0.06em]"
                style={{
                  fontFamily: 'var(--font-accent)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.07)',
                  color: 'rgba(255,255,255,0.6)',
                }}
              >
                {cert}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.75, ease }}
              className="rounded-full px-3 py-1 text-[9px] tracking-[0.06em]"
              style={{
                fontFamily: 'var(--font-accent)',
                border: '1px solid rgba(201,168,76,0.5)',
                background: 'rgba(201,168,76,0.1)',
                color: '#C9A84C',
              }}
            >
              WHO-GMP
            </motion.span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN - STRUCTURED DATA PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="relative flex h-full flex-col justify-between gap-0 overflow-hidden border-t border-white/[0.06] p-6 md:border-l md:border-t-0 md:p-8 lg:p-[40px_32px]"
        >
          {/* Giant ZR Monogram Background */}
          <div
            className="pointer-events-none absolute -bottom-[30px] -right-[20px] select-none text-[160px] font-bold leading-none tracking-[-0.04em] md:text-[220px]"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'rgba(255,255,255,0.022)',
              zIndex: 0,
            }}
          >
            ZR
          </div>

          {/* All content with relative positioning to sit above background */}
          <div className="relative z-[1]">
            {/* BLOCK 1 - HERO NUMBER */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease }}
              className="flex flex-col gap-0"
            >
              <span
                className="mb-2 text-[9px] uppercase tracking-[0.18em]"
                style={{
                  fontFamily: 'var(--font-accent)',
                  color: 'rgba(255,255,255,0.25)',
                }}
              >
                Est. 2003 · Mumbai, India
              </span>
              <div
                className="text-[52px] font-bold leading-none tracking-[-0.03em] md:text-[clamp(56px,7vw,96px)]"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: '#0D7377',
                }}
              >
                20+
              </div>
              <span
                className="mt-2.5 text-[10px] uppercase tracking-[0.14em]"
                style={{
                  fontFamily: 'var(--font-accent)',
                  color: 'rgba(255,255,255,0.3)',
                }}
              >
                Years of Manufacturing Excellence
              </span>
              <div
                className="mt-4 h-[1.5px] w-[40px]"
                style={{ background: '#0D7377' }}
              />
            </motion.div>

            {/* DIVIDER 1 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.45, ease }}
              className="my-6 h-px w-full md:my-7"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />

            {/* BLOCK 2 - 3 MINI STATS */}
            <div className="grid grid-cols-3 gap-0">
              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease }}
                className="border-r border-white/[0.07] pr-3 md:pr-5"
              >
                <div
                  className="text-[22px] font-bold leading-none md:text-[28px]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#ffffff',
                  }}
                >
                  4
                </div>
                <div
                  className="mt-1.5 text-[7px] uppercase tracking-[0.1em] md:text-[8px]"
                  style={{
                    fontFamily: 'var(--font-accent)',
                    color: 'rgba(255,255,255,0.28)',
                  }}
                >
                  Segments
                </div>
                <div
                  className="mt-1 hidden text-[9px] leading-[1.5] md:block"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255,255,255,0.18)',
                  }}
                >
                  Ortho · Gynec
                  <br />
                  Derma · Beauty
                </div>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.58, ease }}
                className="border-r border-white/[0.07] px-3 md:px-5"
              >
                <div
                  className="text-[22px] font-bold leading-none md:text-[28px]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#ffffff',
                  }}
                >
                  5
                </div>
                <div
                  className="mt-1.5 text-[7px] uppercase tracking-[0.1em] md:text-[8px]"
                  style={{
                    fontFamily: 'var(--font-accent)',
                    color: 'rgba(255,255,255,0.28)',
                  }}
                >
                  Dosage Forms
                </div>
                <div
                  className="mt-1 hidden text-[9px] leading-[1.5] md:block"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255,255,255,0.18)',
                  }}
                >
                  Tabs · Caps
                  <br />
                  Sachets · More
                </div>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.66, ease }}
                className="pl-3 md:pl-5"
              >
                <div
                  className="text-[22px] font-bold leading-none md:text-[28px]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#ffffff',
                  }}
                >
                  4
                </div>
                <div
                  className="mt-1.5 text-[7px] uppercase tracking-[0.1em] md:text-[8px]"
                  style={{
                    fontFamily: 'var(--font-accent)',
                    color: 'rgba(255,255,255,0.28)',
                  }}
                >
                  Certifications
                </div>
                <div
                  className="mt-1 hidden text-[9px] leading-[1.5] md:block"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255,255,255,0.18)',
                  }}
                >
                  GMP · ISO
                  <br />
                  FSSAI · WHO
                </div>
              </motion.div>
            </div>

            {/* DIVIDER 2 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.65, ease }}
              className="my-6 h-px w-full md:my-7"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />

            {/* BLOCK 3 - WHO-GMP HIGHLIGHT CARD */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease }}
              className="flex items-start gap-2.5 rounded-[14px] p-3.5 md:gap-3.5 md:p-[18px_20px]"
              style={{
                background: 'rgba(13,115,119,0.12)',
                border: '1px solid rgba(13,115,119,0.28)',
              }}
            >
              {/* Icon */}
              <div
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[9px]"
                style={{ background: 'rgba(201,168,76,0.14)' }}
              >
                <Award size={16} color="#C9A84C" />
              </div>

              {/* Text */}
              <div>
                <div
                  className="mb-1 text-[11px] font-semibold text-white md:text-xs"
                  style={{ fontFamily: 'var(--font-accent)' }}
                >
                  WHO-GMP Certified Facility
                </div>
                <div
                  className="text-[10px] leading-[1.55] md:text-[11px]"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255,255,255,0.38)',
                  }}
                >
                  Export-ready manufacturing to World Health Organization
                  standards
                </div>
                {/* Status */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <div
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: '#22c55e' }}
                  />
                  <span
                    className="text-[9px] tracking-[0.06em]"
                    style={{
                      fontFamily: 'var(--font-accent)',
                      color: 'rgba(255,255,255,0.3)',
                    }}
                  >
                    Certification Active
                  </span>
                </div>
              </div>
            </motion.div>

            {/* BLOCK 4 - LAB VERIFIED ROW */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease }}
              className="mt-3 flex items-center gap-2.5 rounded-xl p-3 md:gap-3 md:p-[14px_16px]"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* Icon */}
              <div
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <FlaskConical size={14} color="rgba(255,255,255,0.4)" />
              </div>

              {/* Text */}
              <div className="flex-1">
                <div
                  className="text-[10px] font-semibold text-white md:text-[11px]"
                  style={{ fontFamily: 'var(--font-accent)' }}
                >
                  Lab Verified — Varni Analytical Labs
                </div>
                <div
                  className="mt-0.5 text-[9px] md:text-[10px]"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(255,255,255,0.28)',
                  }}
                >
                  Every batch tested · Safety · Quality · Microbio
                </div>
              </div>

              {/* 3 colored dots */}
              <div className="flex items-center gap-1">
                <div
                  className="h-[7px] w-[7px] rounded-full"
                  style={{ background: '#22c55e' }}
                />
                <div
                  className="h-[7px] w-[7px] rounded-full"
                  style={{ background: '#3b82f6' }}
                />
                <div
                  className="h-[7px] w-[7px] rounded-full"
                  style={{ background: '#C9A84C' }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </motion.section>
  )
}
