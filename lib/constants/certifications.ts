export interface Certification {
  id: string
  name: string
  issuingBody: string
  scope: string
  year: string
  imageUrl?: string
  description: string
  pdfPath?: string
}

export const certifications: Certification[] = [
  {
    id: '1',
    name: 'GMP Certified',
    issuingBody: 'Good Manufacturing Practice',
    scope: 'Manufacturing facility standards',
    description:
      'Comprehensive quality management system ensuring pharmaceutical-grade manufacturing processes and facility standards',
    year: '2023',
  },
  {
    id: '2',
    name: 'ISO 9001:2015',
    issuingBody: 'International Organization for Standardization',
    scope: 'Quality Management System for healthcare manufacturing',
    description:
      'International standard for quality management systems demonstrating consistent ability to provide products that meet customer and regulatory requirements',
    year: '2023',
    pdfPath: '/documents/iso-cert.pdf',
  },
  {
    id: '3',
    name: 'FSSAI Approved',
    issuingBody: 'Food Safety and Standards Authority of India',
    scope: 'Nutraceutical food product manufacturing',
    description:
      'Indian food safety regulatory compliance for nutraceutical and food supplement manufacturing',
    year: '2024',
  },
  {
    id: '4',
    name: 'WHO-GMP Certified',
    issuingBody: 'World Health Organization',
    scope:
      'Tablets, capsules, powders, effervescents, effervescence — export-grade standard',
    description:
      'World Health Organization Good Manufacturing Practice certification for export-grade pharmaceutical manufacturing',
    year: '2023',
    pdfPath: '/documents/WHO-GMP-ZEALOUS-REMEDIES.pdf',
  },
]
