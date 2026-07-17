'use client'

import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface QuickViewModalProps {
  product: Product | null
  onClose: () => void
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  if (!product) return null

  const image = product.metadata?.featured_image
  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const desc = getMetafieldValue(product.metadata?.short_description)
  const specs = product.metadata?.specifications || []

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {image?.imgix_url && (
            <img
              src={`${image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
              alt={name}
              width={600}
              height={300}
              className="w-full h-56 object-cover rounded-t-2xl"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-ink-700 hover:bg-white shadow"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-ink-900 mb-2">{name}</h3>
          {desc && <p className="text-ink-600 mb-4">{desc}</p>}
          {specs.length > 0 && (
            <div className="mb-4">
              <h4 className="font-semibold text-sm text-ink-800 mb-2">Specifications</h4>
              <dl className="grid grid-cols-2 gap-2 text-sm">
                {specs.map((s, i) => (
                  <div key={i} className="flex justify-between border-b border-ink-100 py-1">
                    <dt className="text-ink-500">{getMetafieldValue(s.label)}</dt>
                    <dd className="font-medium text-ink-800">{getMetafieldValue(s.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="flex gap-3">
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 text-center bg-brand-600 text-white font-semibold py-2.5 rounded-lg hover:bg-brand-700 transition-colors"
            >
              View Full Details
            </Link>
            <Link
              href="/contact"
              className="flex-1 text-center border border-brand-600 text-brand-700 font-semibold py-2.5 rounded-lg hover:bg-brand-50 transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}