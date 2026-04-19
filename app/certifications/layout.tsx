import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/utils/metadata'

export const metadata: Metadata = generatePageMetadata({
  title:
    'Certifications | WHO-GMP, ISO 9001:2015, GMP, FSSAI | Zealous Remedies',
  description:
    'View our certifications: WHO-GMP for international standards, ISO 9001:2015 for quality management, GMP for manufacturing excellence, and FSSAI for food safety compliance.',
  path: '/certifications',
})

export default function CertificationsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
