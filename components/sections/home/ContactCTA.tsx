import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import { contactDetails } from '@/lib/constants/contact'
import FadeInView from '@/components/animations/FadeInView'

export default function ContactCTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-brand-teal to-brand-teal-light text-white">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl text-center">
          <FadeInView>
            <h2 className="mb-6 font-display text-4xl font-bold md:text-5xl">
              Ready to Start Your Manufacturing Journey?
            </h2>
            <p className="mb-10 text-xl text-white/90">
              Partner with Mumbai&apos;s premier contract manufacturer for your
              nutraceutical and ayurvedic products. Let&apos;s create something
              exceptional together.
            </p>

            <div className="mb-12 flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-brand-teal hover:bg-white/90"
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={`tel:${contactDetails.phone.primary}`}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="border-white text-white hover:bg-white hover:text-brand-teal"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us Now
                </Button>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span>{contactDetails.phone.primary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                <span>{contactDetails.email.general}</span>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
