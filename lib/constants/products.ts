export interface Product {
  id: string
  name: string
  slug: string
  description: string
  dosageForms: string[]
  packagingTypes: string[]
  imageUrl?: string
  brochureUrl?: string
}

export const products: Product[] = [
  {
    id: 'tablets-capsules',
    name: 'Tablets & Capsules',
    slug: 'tablets-capsules',
    description:
      'Full-spectrum solid dosage manufacturing with advanced compression and encapsulation technology for pharmaceutical-grade precision.',
    dosageForms: ['Tablets', 'Capsules', 'Coated tablets'],
    packagingTypes: ['Alu-Alu', 'Blister', 'Bottle pack', 'HDPE'],
    imageUrl: '/images/products/tablets-capsules.jpg',
  },
  {
    id: 'sachets-powders',
    name: 'Sachets & Protein Powders',
    slug: 'sachets-powders',
    description:
      'Precision-dosed sachet and powder solutions with high-speed filling lines for nutritional supplements and protein formulations.',
    dosageForms: ['Sachets', 'Protein powders', 'Oral powders'],
    packagingTypes: ['Sachet', 'PET', 'HDPE', 'Bottle pack'],
    imageUrl: '/images/products/sachets-powders.jpg',
  },
  {
    id: 'effervescents',
    name: 'Effervescent Products',
    slug: 'effervescents',
    description:
      'Premium effervescent tablets and powders manufactured in controlled-humidity environments for optimal quality and dissolution.',
    dosageForms: ['Effervescent tablets', 'Effervescent powders'],
    packagingTypes: ['Alu-Alu', 'Tube pack', 'Bottle pack'],
    imageUrl: '/images/products/effervescents.jpg',
  },
]

export const productCategories = [
  {
    name: 'Tablets & Capsules',
    slug: 'tablets-capsules',
    icon: 'Pill',
    shortDescription: 'Solid dosage forms with precision manufacturing',
  },
  {
    name: 'Sachets & Protein Powders',
    slug: 'sachets-powders',
    icon: 'Package',
    shortDescription: 'Nutritional supplements and protein formulations',
  },
  {
    name: 'Effervescent Products',
    slug: 'effervescents',
    icon: 'Droplet',
    shortDescription: 'Fast-dissolving tablets and powders',
  },
]
