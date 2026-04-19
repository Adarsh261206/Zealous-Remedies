/**
 * ClientLogos Component - PLACEHOLDER
 *
 * @description Client logo showcase section.
 * Currently hidden with display: none.
 *
 * TO ACTIVATE:
 * 1. Remove the 'hidden' className
 * 2. Replace placeholder boxes with actual client logos
 * 3. Update logo images in /public/images/clients/
 */

import FadeInView from '@/components/animations/FadeInView'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

export default function ClientLogos() {
  const placeholderLogos = Array.from({ length: 8 }, (_, i) => ({
    id: `client-${i + 1}`,
    name: `Client ${i + 1}`,
    // Replace with actual logo path: `/images/clients/client-${i + 1}.png`
  }))

  return (
    /* ACTIVATE_WHEN_READY: remove 'hidden' className */
    <section className="section-padding hidden bg-brand-surface">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Our Partners</SectionLabel>
          <AnimatedHeading
            text="Trusted by Healthcare Brands Across India"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            We partner with leading pharmaceutical brands, healthcare startups,
            and wellness companies to bring their products to market.
          </p>
        </FadeInView>

        {/* Logo Grid - 2 rows of 4 */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {placeholderLogos.map((logo, idx) => (
            <FadeInView key={logo.id} delay={idx * 0.05}>
              {/* Placeholder Box - Replace with actual logo */}
              <div className="flex h-16 items-center justify-center rounded-lg border border-brand-border bg-brand-border/30">
                <span className="font-accent text-sm text-brand-muted">
                  {logo.name} Logo
                </span>
              </div>
              {/* 
                Replace placeholder with:
                <img 
                  src={`/images/clients/${logo.id}.png`}
                  alt={logo.name}
                  className="w-full h-16 object-contain grayscale hover:grayscale-0 transition-all"
                />
              */}
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}
