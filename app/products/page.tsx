import { getProducts } from '@/lib/cosmic'
import ProductGrid from '@/components/ProductGrid'
import SectionHeading from '@/components/SectionHeading'

export const metadata = {
  title: 'Products — R-Rentals EU',
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <SectionHeading
        title="Equipment Catalog"
        subtitle="Browse our full range of rental equipment. Filter by category, search, and select items to compare."
      />
      <ProductGrid products={products} />
    </div>
  )
}