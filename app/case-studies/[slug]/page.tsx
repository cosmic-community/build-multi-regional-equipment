// app/case-studies/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCaseStudy, getMetafieldValue } from '@/lib/cosmic'
import RelatedProducts from '@/components/RelatedProducts'
import CaseStudyCard from '@/components/CaseStudyCard'
import SolutionCard from '@/components/SolutionCard'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.case_study_title) || caseStudy.title
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const content = getMetafieldValue(caseStudy.metadata?.content)
  const region = getMetafieldValue(caseStudy.metadata?.region)
  const featured = caseStudy.metadata?.featured_image
  const gallery = caseStudy.metadata?.gallery || []
  const timeline = caseStudy.metadata?.timeline || []
  const relatedSolutions = caseStudy.metadata?.related_solutions || []
  const relatedCaseStudies = caseStudy.metadata?.related_case_studies || []

  return (
    <div>
      <section className="relative bg-ink-900 text-white overflow-hidden">
        {featured?.imgix_url && (
          <img
            src={`${featured.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <nav className="text-sm text-ink-300 mb-4">
            <Link href="/case-studies" className="hover:text-white">Case Studies</Link>
            <span className="mx-2">/</span>
            <span>{title}</span>
          </nav>
          {region && <span className="text-brand-300 text-sm font-medium">{region}</span>}
          <h1 className="text-4xl font-extrabold mt-1">{title}</h1>
          {summary && <p className="mt-4 text-lg text-ink-200 max-w-2xl">{summary}</p>}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {content && (
          <div className="max-w-3xl mb-10">
            <p className="text-ink-600 whitespace-pre-line">{content}</p>
          </div>
        )}

        {timeline.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-ink-900 mb-6">Project Timeline</h2>
            <ol className="relative border-l-2 border-brand-200 ml-3 space-y-8">
              {timeline.map((item, i) => (
                <li key={i} className="ml-6">
                  <span className="absolute -left-[9px] w-4 h-4 bg-brand-600 rounded-full border-2 border-white"></span>
                  {item.date && <span className="text-xs text-brand-600 font-medium">{getMetafieldValue(item.date)}</span>}
                  <h3 className="font-semibold text-ink-900">{getMetafieldValue(item.title)}</h3>
                  {item.description && <p className="text-sm text-ink-600 mt-1">{getMetafieldValue(item.description)}</p>}
                </li>
              ))}
            </ol>
          </div>
        )}

        {gallery.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-ink-900 mb-4">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-ink-100">
                  {img?.imgix_url && (
                    <img
                      src={`${img.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                      alt={`${title} ${i + 1}`}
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

        <RelatedProducts products={caseStudy.metadata?.related_products} title="Related Products" />

        {relatedSolutions.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-ink-900 mb-4">Related Solutions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedSolutions.map((s) => {
                if (!s || !s.slug) return null
                return <SolutionCard key={s.id} solution={s} />
              })}
            </div>
          </section>
        )}

        {relatedCaseStudies.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-ink-900 mb-4">Related Case Studies</h2>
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