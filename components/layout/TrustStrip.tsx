/**
 * TrustStrip Component
 *
 * @description Persistent trust signals marquee that appears below navbar on all pages.
 * Uses CSS animation for performance. Pauses on hover.
 *
 * Trust signals: WHO-GMP, ISO, GMP, FSSAI, Lab Tested, Export Ready, Est. 2003, Mumbai
 */

export default function TrustStrip() {
  const trustSignals = [
    'WHO-GMP Certified',
    'ISO 9001:2015',
    'GMP Facility',
    'FSSAI Approved',
    'Lab Tested by Varni Analytical Labs',
    'Export Ready',
    'Est. 2003 — 20+ Years',
    'Mumbai, India',
  ]

  return (
    <div className="h-10 overflow-hidden border-b border-brand-border bg-brand-cream">
      <div className="trust-marquee-container flex h-full items-center">
        {/* First copy */}
        <div className="trust-marquee flex items-center gap-3 whitespace-nowrap">
          {trustSignals.map((signal, idx) => (
            <span key={`first-${idx}`}>
              <span className="bg-brand-teal/8 inline-flex h-6 items-center rounded-full px-3 font-accent text-[11px] font-medium text-brand-teal">
                {signal}
              </span>
              <span className="mx-3 text-brand-teal/40" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>

        {/* Second copy for seamless loop */}
        <div className="trust-marquee flex items-center gap-3 whitespace-nowrap">
          {trustSignals.map((signal, idx) => (
            <span key={`second-${idx}`}>
              <span className="bg-brand-teal/8 inline-flex h-6 items-center rounded-full px-3 font-accent text-[11px] font-medium text-brand-teal">
                {signal}
              </span>
              <span className="mx-3 text-brand-teal/40" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .trust-marquee-container {
          display: flex;
        }

        .trust-marquee-container:hover .trust-marquee {
          animation-play-state: paused;
        }

        .trust-marquee {
          animation: marquee 40s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .trust-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
