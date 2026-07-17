'use client'

import Link from 'next/link'
import { useCompare } from '@/components/CompareProvider'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ComparePage() {
  const { selected, toggle, clear } = useCompare()

  if (selected.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900 mb-4">Compare Equipment</h1>
        <p className="text-ink-500 mb-8">You haven't selected any products to compare yet.</p>
        <Link
          href="/products"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  const allSpecLabels = Array.from(
    new Set(
      selected.flatMap((p) =>
        (p.metadata?.specifications || []).map((s) => getMetafieldValue(s.label)).filter(Boolean)
      )
    )
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-ink-900">Compare Equipment</h1>
        <button onClick={clear} className="text-sm text-ink-500 hover:text-brand-600 underline">
          Clear all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="text-left p-3 text-sm text-ink-400 font-medium w-40"></th>
              {selected.map((p) => {
                const name = getMetafieldValue(p.metadata?.product_name) || p.title
                const image = p.metadata?.featured_image
                return (
                  <th key={p.id} className="p-3 align-top">
                    <div className="bg-white rounded-xl border border-ink-200 p-3">
                      <div className="aspect-[4/3] bg-ink-100 rounded-lg overflow-hidden mb-2">
                        {image?.imgix_url ? (
                          <img
                            src={`${image.imgix_url}?w=400&h=300&fit=crop&auto=format,compress`}
                            alt={name}
                            width={200}
                            height={150}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">⚙️</div>
                        )}
                      </div>
                      <p className="font-semibold text-ink-900 text-sm text-center">{name}</p>
                      <button
                        onClick={() => toggle(p)}
                        className="w-full mt-2 text-xs text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-ink-200">
              <td className="p-3 text-sm font-medium text-ink-600">Category</td>
              {selected.map((p) => (
                <td key={p.id} className="p-3 text-sm text-ink-700 text-center">
                  {getMetafieldValue(p.metadata?.category) || '—'}
                </td>
              ))}
            </tr>
            <tr className="border-t border-ink-200">
              <td className="p-3 text-sm font-medium text-ink-600">Description</td>
              {selected.map((p) => (
                <td key={p.id} className="p-3 text-sm text-ink-600 text-center">
                  {getMetafieldValue(p.metadata?.short_description) || '—'}
                </td>
              ))}
            </tr>
            {allSpecLabels.map((label) => (
              <tr key={label} className="border-t border-ink-200">
                <td className="p-3 text-sm font-medium text-ink-600">{label}</td>
                {selected.map((p) => {
                  const spec = (p.metadata?.specifications || []).find(
                    (s) => getMetafieldValue(s.label) === label
                  )
                  return (
                    <td key={p.id} className="p-3 text-sm text-ink-700 text-center">
                      {spec ? getMetafieldValue(spec.value) : '—'}
                    </td>
                  )
                })}
              </tr>
            ))}
            <tr className="border-t border-ink-200">
              <td className="p-3"></td>
              {selected.map((p) => (
                <td key={p.id} className="p-3 text-center">
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-sm text-brand-600 hover:underline font-medium"
                  >
                    View →
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}