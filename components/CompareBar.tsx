'use client'

import Link from 'next/link'
import { useCompare } from '@/components/CompareProvider'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CompareBar() {
  const { selected, clear } = useCompare()

  if (selected.length === 0) return null

  return (
    <div className="bg-brand-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="text-sm font-semibold shrink-0">
            {selected.length} selected:
          </span>
          <div className="flex gap-2">
            {selected.map((p) => (
              <span key={p.id} className="text-xs bg-brand-600 px-2 py-1 rounded whitespace-nowrap">
                {getMetafieldValue(p.metadata?.product_name) || p.title}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={clear} className="text-xs underline hover:text-brand-200">
            Clear
          </button>
          <Link
            href="/compare"
            className="bg-white text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
          >
            Compare
          </Link>
        </div>
      </div>
    </div>
  )
}