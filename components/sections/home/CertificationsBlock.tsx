import Link from 'next/link'
import { ArrowRight, Award, CheckCircle } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import { certifications } from '@/lib/constants/certifications'

export default function CertificationsBlock() {
  return (
    <section className="section-padding bg-brand-deep text-white">
      <div className="container-custom">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <FadeInView>
            <SectionLabel className="text-brand-gold">
              Quality Certifications
            </SectionLabel>
            <AnimatedHeading
              text="Certified Excellence in Every Batch"
              variant="section"
              className="mb-6 text-white"
            />
            <p className="mb-8 text-lg text-brand-cream/80">
              Our certifications reflect our unwavering commitment to quality,
              safety, and regulatory compliance. Every product manufactured
              meets international standards.
            </p>

            <div className="mb-8 space-y-4">
              {[
                'WHO-GMP certified manufacturing facility',
                'ISO 9001:2015 quality management',
                'FSSAI approved operations',
                'Regular third-party audits',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-brand-gold" />
                  <span className="text-brand-cream/90">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/certifications"
              className="transition-base inline-flex items-center gap-2 font-accent font-semibold text-brand-gold hover:gap-3"
            >
              View All Certifications <ArrowRight className="h-5 w-5" />
            </Link>
          </FadeInView>

          <FadeInView delay={0.2}>
            <div className="grid grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="transition-smooth rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm hover:bg-white/10"
                >
                  <Award className="mb-4 h-10 w-10 text-brand-gold" />
                  <h3 className="mb-2 font-display text-lg font-bold">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-brand-cream/70">
                    {cert.issuingBody}
                  </p>
                </div>
              ))}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
