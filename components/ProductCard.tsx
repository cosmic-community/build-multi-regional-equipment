'use client'

import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { useCompare } from '@/components/CompareProvider'

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { toggle, isSelected } = useCompare()
  const image = product.metadata?.featured_image
  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const category = getMetafieldValue(product.metadata?.category)
  const desc = getMetafieldValue(product.metadata?.short_description)
  const selected = isSelected(product.id)

  return (
    <div className="bg-white rounded-xl border border-ink-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-[4/3] bg-ink-100 overflow-hidden">
        {image?.imgix_url ? (
          <img
            src={`${image.imgix_url}?w=600&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={225}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">⚙️</div>
        )}
        {category && (
          <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-medium px-2 py-1 rounded">
            {category}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-ink-900 mb-1">{name}</h3>
        {desc && <p className="text-sm text-ink-500 line-clamp-2 mb-4">{desc}</p>}

        <div className="mt-auto space-y-2">
          <div className="flex gap-2">
            {onQuickView && (
              <button
                onClick={() => onQuickView(product)}
                className="flex-1 text-xs font-medium border border-ink-200 rounded-lg py-2 hover:bg-ink-50 transition-colors"
              >
                Quick View
              </button>
            )}
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 text-center text-xs font-medium bg-brand-600 text-white rounded-lg py-2 hover:bg-brand-700 transition-colors"
            >
              More Details
            </Link>
          </div>
          <button
            onClick={() => toggle(product)}
            className={`w-full text-xs font-medium rounded-lg py-2 transition-colors ${
              selected
                ? 'bg-brand-100 text-brand-700 border border-brand-300'
                : 'border border-ink-200 hover:bg-ink-50'
            }`}
          >
            {selected ? '✓ Selected' : 'Select Equipment'}
          </button>
        </div>
      </div>
    </div>
  )
}