'use client'

export default function MarqueeTrustStrip() {
  const items = [
    'WHO-GMP Certified',
    'ISO 9001:2015',
    'GMP Facility',
    'FSSAI Approved',
    'Varni Analytical Labs Verified',
    'Export Ready',
    'Est. 2003 · Mumbai',
    '20+ Years Excellence',
    'Nutraceuticals',
    'Ayurvedic Products',
  ]

  return (
    <div
      className="marquee-container"
      style={{
        background: '#F8F5EE',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        padding: 0,
        height: '52px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Left fade overlay */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '80px',
          height: '100%',
          background: 'linear-gradient(to right, #F8F5EE, transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Right fade overlay */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '80px',
          height: '100%',
          background: 'linear-gradient(to left, #F8F5EE, transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Scrolling track */}
      <div
        className="marquee-track"
        style={{
          display: 'flex',
          animation: 'marquee 22s linear infinite',
        }}
      >
        {/* Render items twice for seamless loop */}
        {[...items, ...items].map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              padding: '0 24px',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '11px',
                letterSpacing: '0.06em',
                color: '#0D7377',
                whiteSpace: 'nowrap',
                padding: '4px 14px',
                border: '1px solid rgba(13,115,119,0.2)',
                borderRadius: '100px',
                background: 'rgba(13,115,119,0.05)',
              }}
            >
              {item}
            </span>
            {/* Dot separator */}
            <div
              style={{
                width: '3px',
                height: '3px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.12)',
                flexShrink: 0,
              }}
            />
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

        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
