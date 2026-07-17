import Link from 'next/link'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const image = caseStudy.metadata?.featured_image
  const title = getMetafieldValue(caseStudy.metadata?.case_study_title) || caseStudy.title
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const category = getMetafieldValue(caseStudy.metadata?.category)
  const region = getMetafieldValue(caseStudy.metadata?.region)

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group block bg-white rounded-xl border border-ink-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="aspect-[16/9] bg-ink-100 overflow-hidden relative">
        {image?.imgix_url ? (
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">📁</div>
        )}
        {category && (
          <span className="absolute top-3 left-3 bg-ink-900/80 text-white text-xs px-2 py-1 rounded">
            {category}
          </span>
        )}
      </div>
      <div className="p-5">
        {region && <span className="text-xs text-brand-600 font-medium">{region}</span>}
        <h3 className="font-semibold text-ink-900 group-hover:text-brand-600 transition-colors mt-1">{title}</h3>
        {summary && <p className="text-sm text-ink-500 line-clamp-2 mt-1">{summary}</p>}
      </div>
    </Link>
  )
}