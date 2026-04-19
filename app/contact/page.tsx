import { Metadata } from 'next'
import ContactForm from '@/components/sections/contact/ContactForm'
import ContactInfo from '@/components/sections/contact/ContactInfo'
import MapEmbed from '@/components/sections/contact/MapEmbed'

export const metadata: Metadata = {
  title: 'Contact Us | Zealous Remedies',
  description:
    'Get in touch with Zealous Remedies for contract manufacturing inquiries and partnerships.',
}

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="mb-6 font-display text-5xl font-bold text-brand-deep">
          Contact Us
        </h1>
        <p className="mb-16 max-w-3xl text-xl text-brand-muted">
          Let&apos;s discuss how we can bring your nutraceutical and ayurvedic
          products to life.
        </p>
        <div className="grid gap-12 lg:grid-cols-2">
          <ContactForm />
          <ContactInfo />
        </div>
        <MapEmbed />
      </div>
    </div>
  )
}
