'use client'

import type { Product } from '@/types'
import { useCompare } from '@/components/CompareProvider'

export default function CompareButton({ product }: { product: Product }) {
  const { toggle, isSelected } = useCompare()
  const selected = isSelected(product.id)

  return (
    <button
      onClick={() => toggle(product)}
      className={`font-semibold px-6 py-3 rounded-lg border transition-colors ${
        selected
          ? 'bg-brand-100 text-brand-700 border-brand-300'
          : 'border-brand-600 text-brand-700 hover:bg-brand-50'
      }`}
    >
      {selected ? '✓ Added to Compare' : '+ Add to Compare'}
    </button>
  )
}