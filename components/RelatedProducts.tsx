import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function RelatedProducts({
  products,
  title = 'Related Products',
}: {
  products?: Product[]
  title?: string
}) {
  if (!products || products.length === 0) return null

  return (
    <section className="mt-10">
      <h3 className="text-xl font-bold text-ink-900 mb-4">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => {
          if (!p || !p.slug) return null
          const image = p.metadata?.featured_image
          const name = getMetafieldValue(p.metadata?.product_name) || p.title
          return (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="group block bg-white rounded-lg border border-ink-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-square bg-ink-100 overflow-hidden">
                {image?.imgix_url ? (
                  <img
                    src={`${image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                    alt={name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">⚙️</div>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-ink-800 group-hover:text-brand-600 line-clamp-2">{name}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}