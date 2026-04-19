export interface Segment {
  id: string
  name: string
  slug: string
  description: string
  targetBuyer: string
  keyProducts: string[]
  accentColor: string
  iconName: string
}

export const segments: Segment[] = [
  {
    id: '1',
    name: 'Ortho',
    slug: 'ortho',
    description:
      'Bone health, joint support, and musculoskeletal wellness formulations',
    targetBuyer: 'Orthopedic doctors, hospitals, pharma brands',
    keyProducts: [
      'Calcium + Vitamin D3 combinations',
      'Glucosamine & Chondroitin',
      'Collagen peptides',
      'Joint pain relief formulations',
      'Bone density support',
    ],
    accentColor: '#0D7377',
    iconName: 'Bone',
  },
  {
    id: '2',
    name: 'Gynec',
    slug: 'gynec',
    description: "Women's health and reproductive wellness supplements",
    targetBuyer: "Gynecologists, women's health brands",
    keyProducts: [
      'Prenatal vitamins',
      'Folic acid combinations',
      'Iron + calcium supplements',
      'Hormonal balance formulations',
      'Menopause support',
    ],
    accentColor: '#9B59B6',
    iconName: 'Heart',
  },
  {
    id: '3',
    name: 'Derma',
    slug: 'derma',
    description: 'Skin health, hair care, and beauty from within',
    targetBuyer: 'Dermatologists, cosmeceutical brands',
    keyProducts: [
      'Biotin & collagen',
      'Antioxidant complexes',
      'Skin brightening formulations',
      'Hair growth supplements',
      'Anti-aging nutrients',
    ],
    accentColor: '#E67E22',
    iconName: 'Sparkles',
  },
  {
    id: '4',
    name: 'Beautician',
    slug: 'beautician',
    description: 'Professional beauty supplements for salons and beauticians',
    targetBuyer: 'Salon brands, beauty startups, cosmeceutical companies',
    keyProducts: [
      'Skin radiance boosters',
      'Hair strength formulations',
      'Nail health supplements',
      'Beauty multivitamins',
      'Collagen drinks',
    ],
    accentColor: '#C9A84C',
    iconName: 'Star',
  },
]
