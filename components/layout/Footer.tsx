import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { contactDetails } from '@/lib/constants/contact'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-deep text-white">
      {/* Top Section - CTA Band */}
      <div className="border-b border-white/10">
        <div className="container-custom py-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <h2 className="mb-2 font-display text-3xl font-bold md:text-4xl">
                Zealous Remedies
              </h2>
              <p className="font-display text-lg italic text-white/70">
                Crafting health solutions with scientific precision
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="mb-4 font-display text-xl">
                Ready to start manufacturing?
              </p>
              <Link
                href="/contact"
                className="transition-base mb-3 inline-block rounded-xl bg-brand-teal px-8 py-4 font-accent font-semibold text-white hover:bg-brand-teal-light"
              >
                Get a Quote
              </Link>
              <div className="flex flex-col gap-1 text-sm text-white/70">
                <a
                  href={`tel:${contactDetails.phone.primaryRaw}`}
                  className="transition-colors hover:text-brand-teal"
                >
                  {contactDetails.phone.primary}
                </a>
                <a
                  href={`tel:${contactDetails.phone.secondaryRaw}`}
                  className="transition-colors hover:text-brand-teal"
                >
                  {contactDetails.phone.secondary}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section - Links */}
      <div className="bg-brand-deep/80">
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1 - Company */}
            <div>
              <h3 className="mb-6 font-accent text-sm font-semibold uppercase tracking-wider text-brand-teal">
                Company
              </h3>
              <ul className="space-y-3">
                {[
                  'About Us',
                  'Our Story',
                  'Leadership',
                  'Certifications',
                  'Lab Reports',
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 - Products */}
            <div>
              <h3 className="mb-6 font-accent text-sm font-semibold uppercase tracking-wider text-brand-teal">
                Products
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/products/tablets-capsules"
                    className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                  >
                    Tablets & Capsules
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/sachets-powders"
                    className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                  >
                    Sachets & Powders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/effervescents"
                    className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                  >
                    Effervescents
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products#packaging"
                    className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                  >
                    Packaging Options
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 - Segments */}
            <div>
              <h3 className="mb-6 font-accent text-sm font-semibold uppercase tracking-wider text-brand-teal">
                Segments
              </h3>
              <ul className="space-y-3">
                {['Ortho', 'Gynec', 'Derma', 'Beautician', 'Export Buyers'].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href={`/segments/${item.toLowerCase()}`}
                        className="inline-block text-white/90 transition-all hover:translate-x-1 hover:text-brand-teal"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Column 4 - Contact */}
            <div>
              <h3 className="mb-6 font-accent text-sm font-semibold uppercase tracking-wider text-brand-teal">
                Contact
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-brand-teal" />
                  <address className="text-sm not-italic leading-relaxed text-white/90">
                    Zealous House, Opp. Shreeram Hotel,
                    <br />
                    Poisar, Kandivali East,
                    <br />
                    Mumbai – 400101
                  </address>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0 text-brand-teal" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={`tel:${contactDetails.phone.primaryRaw}`}
                      className="text-sm text-white/90 transition-colors hover:text-brand-teal"
                    >
                      {contactDetails.phone.primary}
                    </a>
                    <a
                      href={`tel:${contactDetails.phone.secondaryRaw}`}
                      className="text-sm text-white/90 transition-colors hover:text-brand-teal"
                    >
                      {contactDetails.phone.secondary}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 flex-shrink-0 text-brand-teal" />
                  <a
                    href={`mailto:${contactDetails.email.general}`}
                    className="break-all text-sm text-white/90 transition-colors hover:text-brand-teal"
                  >
                    {contactDetails.email.general}
                  </a>
                </div>
                <a
                  href={contactDetails.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/90 transition-colors hover:text-brand-teal"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accent Line */}
      <div className="h-px bg-brand-teal/30" />

      {/* Bottom Bar */}
      <div className="container-custom py-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-white/50">
            © {currentYear} Zealous Remedies. All rights reserved.
          </p>

          {/* Certification Badges */}
          <div className="flex items-center gap-4 font-accent text-xs text-white/60">
            <span className="rounded border border-white/20 px-3 py-1">
              GMP
            </span>
            <span className="rounded border border-white/20 px-3 py-1">
              ISO
            </span>
            <span className="rounded border border-white/20 px-3 py-1">
              FSSAI
            </span>
            <span className="rounded border border-white/20 px-3 py-1">
              WHO-GMP
            </span>
          </div>

          <Link
            href="/privacy"
            className="text-sm text-white/50 transition-colors hover:text-brand-teal"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
