'use client'

import { useMemo, useState } from 'react'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import QuickViewModal from '@/components/QuickViewModal'

const CATEGORIES = [
  'Pumps',
  'Tanks',
  'Drainage Systems',
  'Spill Containment',
  'Filtration Units',
  'Safety Equipment',
  'Instrumentation',
]

export default function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [quickView, setQuickView] = useState<Product | null>(null)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const name = getMetafieldValue(p.metadata?.product_name) || p.title
      const desc = getMetafieldValue(p.metadata?.short_description)
      const cat = getMetafieldValue(p.metadata?.category)
      const matchesSearch =
        search.trim() === '' ||
        name.toLowerCase().includes(search.toLowerCase()) ||
        desc.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || cat === category
      return matchesSearch && matchesCategory
    })
  }, [products, search, category])

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search equipment..."
          className="w-full px-4 py-3 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
        />
        <div className="flex flex-wrap gap-2">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                category === cat
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-ink-600 border-ink-200 hover:border-brand-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-ink-500">No equipment matches your filters.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
          ))}
        </div>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}