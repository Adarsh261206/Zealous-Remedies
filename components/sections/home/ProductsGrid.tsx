import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import ProductCard from '@/components/ui/ProductCard'
import { products } from '@/lib/constants/products'
import FadeInView from '@/components/animations/FadeInView'
import StaggerChildren from '@/components/animations/StaggerChildren'

export default function ProductsGrid() {
  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Our Products</SectionLabel>
          <AnimatedHeading
            text="Comprehensive Manufacturing Capabilities"
            variant="section"
            className="mb-6"
          />
          <p className="mx-auto max-w-3xl text-lg text-brand-muted">
            From tablets to effervescents, we offer complete dosage form
            solutions with pharmaceutical-grade quality and precision.
          </p>
        </FadeInView>

        <StaggerChildren className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerChildren>

        <FadeInView className="text-center">
          <Link
            href="/products"
            className="transition-base inline-flex items-center gap-2 font-accent text-lg font-semibold text-brand-teal hover:gap-3"
          >
            View All Products <ArrowRight className="h-5 w-5" />
          </Link>
        </FadeInView>
      </div>
    </section>
  )
}
