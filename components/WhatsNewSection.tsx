'use client'

import { useState } from 'react'
import type { Product } from '@/types'
import ProductCard from '@/components/ProductCard'
import QuickViewModal from '@/components/QuickViewModal'

export default function WhatsNewSection({ products }: { products: Product[] }) {
  const [quickView, setQuickView] = useState<Product | null>(null)

  if (products.length === 0) return null

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          if (!product || !product.slug) return null
          return <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
        })}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}