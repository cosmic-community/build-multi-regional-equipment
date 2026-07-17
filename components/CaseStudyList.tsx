'use client'

import { useMemo, useState } from 'react'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import CaseStudyCard from '@/components/CaseStudyCard'

const PER_PAGE = 6

export default function CaseStudyList({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)

  const categories = useMemo(() => {
    const set = new Set<string>()
    caseStudies.forEach((cs) => {
      const cat = getMetafieldValue(cs.metadata?.category)
      if (cat) set.add(cat)
    })
    return ['All', ...Array.from(set)]
  }, [caseStudies])

  const filtered = useMemo(() => {
    if (category === 'All') return caseStudies
    return caseStudies.filter((cs) => getMetafieldValue(cs.metadata?.category) === category)
  }, [caseStudies, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paged = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat)
              setPage(1)
            }}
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

      {paged.length === 0 ? (
        <div className="text-center py-16 text-ink-500">No case studies found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paged.map((cs) => (
            <CaseStudyCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                p === currentPage
                  ? 'bg-brand-600 text-white'
                  : 'bg-white border border-ink-200 text-ink-600 hover:border-brand-400'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}