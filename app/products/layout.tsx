import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/utils/metadata'

export const metadata: Metadata = generatePageMetadata({
  title:
    'Manufacturing Range | Tablets, Capsules, Sachets, Powders & Effervescents | Zealous Remedies',
  description:
    'Comprehensive dosage form solutions: Tablets & Capsules, Sachets & Powders, Effervescent Tablets. Pharmaceutical-grade precision for nutraceuticals and ayurvedic products.',
  path: '/products',
})

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
