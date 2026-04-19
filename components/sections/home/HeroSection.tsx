'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Award } from 'lucide-react'

export default function HeroSection() {
  // Split text into words for animation
  const headingWords = [
    { text: 'Precision', color: '#0D7377', italic: true },
    { text: 'Manufacturing', color: '#FFFFFF', italic: false },
    { text: 'for', color: '#FFFFFF', italic: false },
    { text: 'the', color: '#FFFFFF', italic: false },
    { text: 'Next', color: '#FFFFFF', italic: false },
    { text: 'Generation', color: '#FFFFFF', italic: false },
    { text: 'of', color: '#FFFFFF', italic: false },
    { text: 'Health', color: '#C9A84C', italic: true },
  ]

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: '#0A1628',
        minHeight: 'max(100vh, 700px)',
      }}
    >
      {/* Noise texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.025,
          pointerEvents: 'none',
        }}
      />

      {/* Grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '100% 80px',
          pointerEvents: 'none',
        }}
      />

      {/* Content Grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: '55fr 45fr',
          minHeight: 'max(100vh, 700px)',
        }}
      >
        {/* LEFT COLUMN */}
        <div
          className="relative flex flex-col justify-center"
          style={{
            padding: 'clamp(40px, 6vw, 80px)',
            paddingTop: '60px',
            paddingBottom: '60px',
          }}
        >
          {/* [A] EYEBROW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '28px',
            }}
          >
            <div
              style={{ width: '28px', height: '1.5px', background: '#0D7377' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                color: '#0D7377',
                textTransform: 'uppercase',
              }}
            >
              Mumbai, India · Est. 2003
            </span>
          </motion.div>

          {/* [B] MAIN HEADING - Word by word animation */}
          <div style={{ marginBottom: '28px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 4.8vw, 68px)',
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
              }}
            >
              {headingWords.map((word, index) => (
                <span
                  key={index}
                  style={{
                    display: 'inline-block',
                    overflow: 'hidden',
                    marginRight: word.text === 'for' || word.text === 'of' ? '0.3em' : '0.25em',
                  }}
                >
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.1 + index * 0.07,
                    }}
                    style={{
                      display: 'inline-block',
                      color: word.color,
                      fontStyle: word.italic ? 'italic' : 'normal',
                    }}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          {/* [C] SUBHEADING */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.45)',
              maxWidth: '420px',
              marginBottom: '36px',
            }}
          >
            WHO-GMP & ISO 9001:2015 certified contract manufacturer of
            nutraceuticals and ayurvedic products. Tablets, capsules, sachets,
            powders & effervescents.
          </motion.p>

          {/* [D] BUTTON ROW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '36px',
            }}
          >
            <Link
              href="/contact"
              style={{
                background: '#C9A84C',
                color: 'white',
                fontFamily: 'var(--font-accent)',
                fontSize: '13px',
                fontWeight: 500,
                padding: '13px 26px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#b8963e'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#C9A84C'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Request a Quote →
            </Link>
            <Link
              href="/products"
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.7)',
                fontFamily: 'var(--font-accent)',
                fontSize: '13px',
                padding: '13px 26px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'
                e.currentTarget.style.color = 'white'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
              }}
            >
              View Our Products
            </Link>
          </motion.div>

          {/* [E] CERT PILLS */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
          >
            {[
              { text: '✓ GMP Certified', isGold: false },
              { text: '✓ ISO 9001:2015', isGold: false },
              { text: '✓ FSSAI Approved', isGold: false },
              { text: '✓ WHO-GMP Certified', isGold: true },
            ].map((pill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.75 + idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  height: '28px',
                  padding: '0 12px',
                  border: pill.isGold
                    ? '1px solid rgba(201,168,76,0.35)'
                    : '1px solid rgba(13,115,119,0.35)',
                  background: pill.isGold
                    ? 'rgba(201,168,76,0.07)'
                    : 'rgba(13,115,119,0.07)',
                  borderRadius: '100px',
                  color: pill.isGold ? '#C9A84C' : '#0D7377',
                  fontSize: '10px',
                  letterSpacing: '0.05em',
                  fontFamily: 'var(--font-accent)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {pill.text}
              </motion.div>
            ))}
          </motion.div>

          {/* [F] SCROLL INDICATOR */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            style={{
              position: 'absolute',
              bottom: '40px',
              left: 'clamp(40px, 6vw, 80px)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div
              style={{
                width: '20px',
                height: '32px',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: '100px',
                display: 'flex',
                justifyContent: 'center',
                paddingTop: '6px',
              }}
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  width: '3px',
                  height: '6px',
                  background: 'rgba(255,255,255,0.3)',
                  borderRadius: '100px',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.3)',
                textTransform: 'uppercase',
              }}
            >
              Scroll
            </span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col justify-center"
          style={{
            borderLeft: '1px solid rgba(255,255,255,0.05)',
            padding: '60px 48px',
          }}
        >
          {/* [R1] GHOST BACKGROUND NUMBER */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontFamily: 'var(--font-display)',
              fontSize: '200px',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.025)',
              lineHeight: 1,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            20
          </div>

          {/* [R2] HERO STAT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', zIndex: 2, marginBottom: '24px' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '76px',
                fontWeight: 700,
                color: '#0D7377',
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              20+
            </div>
            <div
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                color: 'rgba(255,255,255,0.3)',
                textTransform: 'uppercase',
                marginTop: '10px',
              }}
            >
              Years of Manufacturing Excellence
            </div>
            <div
              style={{
                width: '36px',
                height: '1.5px',
                background: '#0D7377',
                marginTop: '16px',
              }}
            />
          </motion.div>

          {/* [R3] DIVIDER */}
          <div
            style={{
              width: '100%',
              height: '1px',
              background: 'rgba(255,255,255,0.07)',
              margin: '24px 0',
            }}
          />

          {/* [R4] MINI STATS ROW */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              position: 'relative',
              zIndex: 2,
              gap: '0',
            }}
          >
            {[
              {
                number: '4',
                label: 'SEGMENTS',
                sub: 'Ortho · Gynec · Derma · Beauty',
              },
              {
                number: '5',
                label: 'DOSAGE FORMS',
                sub: 'Tabs · Caps · Sachets · Powders',
              },
              {
                number: '4',
                label: 'CERTIFICATIONS',
                sub: 'GMP · ISO · FSSAI · WHO',
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                style={{
                  padding: idx === 0 ? '0 20px 0 0' : idx === 2 ? '0 0 0 20px' : '0 20px',
                  borderLeft: idx > 0 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '32px',
                    fontWeight: 700,
                    color: 'white',
                    lineHeight: 1,
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    color: 'rgba(255,255,255,0.3)',
                    marginTop: '8px',
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '9px',
                    color: 'rgba(255,255,255,0.18)',
                    marginTop: '5px',
                    lineHeight: 1.4,
                  }}
                >
                  {stat.sub}
                </div>
              </div>
            ))}
          </motion.div>

          {/* [R5] DIVIDER */}
          <div
            style={{
              width: '100%',
              height: '1px',
              background: 'rgba(255,255,255,0.07)',
              margin: '24px 0',
            }}
          />

          {/* [R6] WHO-GMP HIGHLIGHT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(13,115,119,0.1)',
              border: '1px solid rgba(13,115,119,0.25)',
              borderRadius: '12px',
              padding: '18px 20px',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                background: 'rgba(201,168,76,0.12)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Award size={16} color="#C9A84C" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'white',
                  marginBottom: '4px',
                }}
              >
                WHO-GMP Certified Facility
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.38)',
                  lineHeight: 1.55,
                }}
              >
                Export-ready manufacturing meeting World Health Organization
                standards
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
