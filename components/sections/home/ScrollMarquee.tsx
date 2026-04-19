'use client'

import { motion } from 'framer-motion'

const items = [
  'WHO-GMP Certified',
  'ISO 9001:2015',
  'GMP Facility',
  'FSSAI Approved',
  'Varni Analytical Labs Verified',
  'Export Ready',
  'Est. 2003',
  '20+ Years Mumbai',
  'Nutraceuticals',
  'Ayurvedic',
]

export default function ScrollMarquee() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.95 }}
      className="relative mt-2.5 h-10 overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* Left Fade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '60px',
          zIndex: 2,
          pointerEvents: 'none',
          background: 'linear-gradient(to right, #F0EDE6, transparent)',
        }}
      />

      {/* Right Fade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '60px',
          zIndex: 2,
          pointerEvents: 'none',
          background: 'linear-gradient(to left, #F0EDE6, transparent)',
        }}
      />

      {/* Scrolling Content */}
      <div
        style={{
          display: 'flex',
          animation: 'marquee 20s linear infinite',
          alignItems: 'center',
          height: '100%',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.animationPlayState = 'paused'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.animationPlayState = 'running'
        }}
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                color: '#0D7377',
                border: '1px solid rgba(13,115,119,0.2)',
                background: 'rgba(13,115,119,0.04)',
                borderRadius: '100px',
                padding: '4px 14px',
                whiteSpace: 'nowrap',
                margin: '0 8px',
              }}
            >
              {item}
            </span>
            {/* Dot separator */}
            {index < items.length * 2 - 1 && (
              <div
                style={{
                  width: '3px',
                  height: '3px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.15)',
                }}
              />
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </motion.div>
  )
}
