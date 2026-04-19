import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/utils/metadata'

export const metadata: Metadata = generatePageMetadata({
  title:
    'Lab Reports | Varni Analytical Labs Tested | Quality Assurance | Zealous Remedies',
  description:
    'Access our comprehensive laboratory test reports. All products tested by Varni Analytical Labs for microbiological safety, product safety, and quality assurance.',
  path: '/lab-reports',
})

export default function LabReportsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
