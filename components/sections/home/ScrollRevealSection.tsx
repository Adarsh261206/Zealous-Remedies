'use client'

import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'

export default function ScrollRevealSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Scale goes from 0.85 → 1.0 as section enters
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1])

  // Opacity: content fades in
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  const features = [
    {
      label: '01',
      heading: 'Pharmaceutical-Grade Precision',
      body: 'Every formulation engineered to exact pharmaceutical standards. GMP & WHO-GMP certified processes in every batch.',
      background: '#0A1628',
      textColor: 'white',
      labelColor: 'rgba(255,255,255,0.2)',
      bodyColor: 'rgba(255,255,255,0.45)',
      lineColor: '#0D7377',
      delay: 0,
    },
    {
      label: '02',
      heading: 'Third-Party Validated Quality',
      body: 'Every product independently tested at Varni Analytical Labs. Microbiological compliance, safety, and quality assurance on every batch.',
      background: '#0D7377',
      textColor: 'white',
      labelColor: 'rgba(255,255,255,0.3)',
      bodyColor: 'rgba(255,255,255,0.6)',
      showBadge: true,
      delay: 0.1,
    },
    {
      label: '03',
      heading: 'Formulations for 4 Segments',
      background: '#F0EDE4',
      textColor: '#0A1628',
      labelColor: 'rgba(0,0,0,0.2)',
      bodyColor: '#1E293B',
      border: '1px solid rgba(0,0,0,0.06)',
      showSegments: true,
      delay: 0.2,
    },
  ]

  const segments = [
    { color: '#0D7377', label: 'Orthopedic' },
    { color: '#9B59B6', label: 'Gynecology' },
    { color: '#E67E22', label: 'Dermatology' },
    { color: '#C9A84C', label: 'Beautician' },
  ]

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#F8F5EE',
        padding: '120px 0',
        overflow: 'hidden',
      }}
    >
      <motion.div style={{ scale, transformOrigin: 'center top' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 48px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2px',
          }}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              style={{
                opacity,
                background: feature.background,
                padding: '56px 48px',
                borderRadius: '20px',
                border: feature.border || 'none',
              }}
            >
              {/* Label */}
              <div
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '11px',
                  color: feature.labelColor,
                  marginBottom: '16px',
                }}
              >
                {feature.label}
              </div>

              {/* Heading */}
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '28px',
                  fontWeight: 700,
                  color: feature.textColor,
                  marginBottom: '16px',
                  lineHeight: 1.2,
                }}
              >
                {feature.heading}
              </h3>

              {/* Body text or segments */}
              {feature.showSegments ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    marginTop: '20px',
                  }}
                >
                  {segments.map((segment, segIdx) => (
                    <div
                      key={segIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: segment.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '14px',
                          color: '#1E293B',
                        }}
                      >
                        {segment.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '14px',
                      color: feature.bodyColor,
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.body}
                  </p>

                  {/* Bottom element */}
                  {feature.showBadge ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '32px',
                      }}
                    >
                      <div
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.6)',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-accent)',
                          fontSize: '11px',
                          color: 'rgba(255,255,255,0.6)',
                          letterSpacing: '0.08em',
                        }}
                      >
                        Varni Analytical Labs
                      </span>
                    </div>
                  ) : (
                    <div
                      style={{
                        width: '40px',
                        height: '2px',
                        background: feature.lineColor,
                        marginTop: '32px',
                      }}
                    />
                  )}
                </>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
