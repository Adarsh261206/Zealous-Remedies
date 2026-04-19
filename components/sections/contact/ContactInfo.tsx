import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Card from '@/components/ui/Card'
import { contactDetails } from '@/lib/constants/contact'

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-brand-teal/10 p-3">
            <MapPin className="h-6 w-6 text-brand-teal" />
          </div>
          <div>
            <h3 className="mb-2 font-display text-lg font-bold text-brand-deep">
              Address
            </h3>
            <p className="text-brand-muted">
              {contactDetails.address.line1}
              <br />
              {contactDetails.address.line2}
              <br />
              {contactDetails.address.city}, {contactDetails.address.state}{' '}
              {contactDetails.address.pincode}
              <br />
              {contactDetails.address.country}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-brand-teal/10 p-3">
            <Phone className="h-6 w-6 text-brand-teal" />
          </div>
          <div>
            <h3 className="mb-2 font-display text-lg font-bold text-brand-deep">
              Phone
            </h3>
            <p className="text-brand-muted">
              <a
                href={`tel:${contactDetails.phone.primary}`}
                className="transition-base hover:text-brand-teal"
              >
                {contactDetails.phone.primary}
              </a>
              <br />
              <a
                href={`tel:${contactDetails.phone.secondary}`}
                className="transition-base hover:text-brand-teal"
              >
                {contactDetails.phone.secondary}
              </a>
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-brand-teal/10 p-3">
            <Mail className="h-6 w-6 text-brand-teal" />
          </div>
          <div>
            <h3 className="mb-2 font-display text-lg font-bold text-brand-deep">
              Email
            </h3>
            <p className="text-brand-muted">
              <a
                href={`mailto:${contactDetails.email.general}`}
                className="transition-base hover:text-brand-teal"
              >
                {contactDetails.email.general}
              </a>
              <br />
              <a
                href={`mailto:${contactDetails.email.sales}`}
                className="transition-base hover:text-brand-teal"
              >
                {contactDetails.email.sales}
              </a>
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-brand-teal/10 p-3">
            <Clock className="h-6 w-6 text-brand-teal" />
          </div>
          <div>
            <h3 className="mb-2 font-display text-lg font-bold text-brand-deep">
              Business Hours
            </h3>
            <p className="text-brand-muted">
              Monday - Friday: {contactDetails.businessHours.weekdays}
              <br />
              Saturday: {contactDetails.businessHours.saturday}
              <br />
              Sunday: {contactDetails.businessHours.sunday}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
