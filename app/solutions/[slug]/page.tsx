// app/solutions/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSolution, getMetafieldValue } from '@/lib/cosmic'
import RelatedProducts from '@/components/RelatedProducts'
import CaseStudyCard from '@/components/CaseStudyCard'

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const solution = await getSolution(slug)

  if (!solution) {
    notFound()
  }

  const name = getMetafieldValue(solution.metadata?.solution_name) || solution.title
  const description = getMetafieldValue(solution.metadata?.description)
  const featured = solution.metadata?.featured_image
  const gallery = solution.metadata?.gallery || []
  const industries = solution.metadata?.industries_served || []
  const relatedCaseStudies = solution.metadata?.related_case_studies || []

  return (
    <div>
      <section className="relative bg-ink-900 text-white overflow-hidden">
        {featured?.imgix_url && (
          <img
            src={`${featured.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <nav className="text-sm text-ink-300 mb-4">
            <Link href="/solutions" className="hover:text-white">Solutions</Link>
            <span className="mx-2">/</span>
            <span>{name}</span>
          </nav>
          <h1 className="text-4xl font-extrabold">{name}</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {description && (
          <div className="prose max-w-3xl mb-10">
            <p className="text-lg text-ink-600 whitespace-pre-line">{description}</p>
          </div>
        )}

        {industries.length > 0 && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-ink-900 mb-3">Industries Served</h2>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind, i) => (
                <span key={i} className="bg-brand-100 text-brand-700 text-sm px-3 py-1.5 rounded-full">
                  {getMetafieldValue(ind)}
                </span>
              ))}
            </div>
          </div>
        )}

        {gallery.length > 0 && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-ink-900 mb-3">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-ink-100">
                  {img?.imgix_url && (
                    <img
                      src={`${img.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                      alt={`${name} ${i + 1}`}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <RelatedProducts products={solution.metadata?.related_products} title="Related Products" />

        {relatedCaseStudies.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-ink-900 mb-4">Related Case Studies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCaseStudies.map((cs) => {
                if (!cs || !cs.slug) return null
                return <CaseStudyCard key={cs.id} caseStudy={cs} />
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}