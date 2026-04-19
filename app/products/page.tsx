import { Metadata } from 'next'
import ProductHero from '@/components/sections/products/ProductHero'
import DosageFormGrid from '@/components/sections/products/DosageFormGrid'
import PackagingOptions from '@/components/sections/products/PackagingOptions'

export const metadata: Metadata = {
  title: 'Our Products | Zealous Remedies',
  description:
    'Explore our comprehensive range of nutraceutical and ayurvedic products including tablets, capsules, sachets, powders, and effervescents.',
}

export default function ProductsPage() {
  return (
    <>
      <ProductHero />
      <DosageFormGrid />
      <PackagingOptions />
    </>
  )
}
