import ProductCard from '@/components/ui/ProductCard'
import { products } from '@/lib/constants/products'
import StaggerChildren from '@/components/animations/StaggerChildren'

export default function DosageFormGrid() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <StaggerChildren className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerChildren>
      </div>
    </section>
  )
}
