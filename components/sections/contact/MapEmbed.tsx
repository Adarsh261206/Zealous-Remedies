import { contactDetails } from '@/lib/constants/contact'

export default function MapEmbed() {
  return (
    <div className="mt-16">
      <h2 className="mb-6 font-display text-3xl font-bold text-brand-deep">
        Find Us
      </h2>
      <div className="h-96 overflow-hidden rounded-2xl border border-brand-border">
        <iframe
          src={`https://www.google.com/maps?q=${contactDetails.mapCoordinates.lat},${contactDetails.mapCoordinates.lng}&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
