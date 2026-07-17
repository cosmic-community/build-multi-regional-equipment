import Link from 'next/link'
import type { Solution } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SolutionCard({ solution }: { solution: Solution }) {
  const image = solution.metadata?.featured_image
  const name = getMetafieldValue(solution.metadata?.solution_name) || solution.title
  const desc = getMetafieldValue(solution.metadata?.short_description)

  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group block bg-white rounded-xl border border-ink-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="aspect-[16/9] bg-ink-100 overflow-hidden">
        {image?.imgix_url ? (
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">💡</div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-ink-900 group-hover:text-brand-600 transition-colors">{name}</h3>
        {desc && <p className="text-sm text-ink-500 line-clamp-2 mt-1">{desc}</p>}
      </div>
    </Link>
  )
}