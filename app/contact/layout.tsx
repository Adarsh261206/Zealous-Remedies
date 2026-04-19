import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/utils/metadata'

export const metadata: Metadata = generatePageMetadata({
  title: 'Contact Zealous Remedies | Get a Manufacturing Quote | Mumbai',
  description:
    'Get in touch with Zealous Remedies for contract manufacturing inquiries. Located in Kandivali East, Mumbai. Call +91 84336 20131 or email zealousremedies2003@gmail.com',
  path: '/contact',
})

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
