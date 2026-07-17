import { getSafety, getMetafieldValue } from '@/lib/cosmic'
import SectionHeading from '@/components/SectionHeading'
import RelatedProducts from '@/components/RelatedProducts'
import CaseStudyCard from '@/components/CaseStudyCard'

export const metadata = {
  title: 'Safety & Responsibility — R-Rentals EU',
}

export default async function SafetyPage() {
  const safety = await getSafety()

  const overview = getMetafieldValue(safety?.metadata?.overview)
  const hero = safety?.metadata?.hero_image
  const values = safety?.metadata?.safety_values || []
  const training = getMetafieldValue(safety?.metadata?.training_info)
  const metrics = safety?.metadata?.metrics || []
  const performance = getMetafieldValue(safety?.metadata?.performance)
  const relatedCaseStudies = safety?.metadata?.related_case_studies || []

  return (
    <div>
      <section className="relative bg-ink-900 text-white overflow-hidden">
        {hero?.imgix_url && (
          <img
            src={`${hero.imgix_url}?w=2000&h=700&fit=crop&auto=format,compress`}
            alt="Safety & Responsibility"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <h1 className="text-4xl font-extrabold">Safety & Responsibility</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {overview && (
          <div className="max-w-3xl mb-12">
            <p className="text-lg text-ink-600 whitespace-pre-line">{overview}</p>
          </div>
        )}

        {metrics.length > 0 && (
          <section className="mb-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((m, i) => (
                <div key={i} className="bg-brand-600 text-white rounded-xl p-6 text-center">
                  <div className="text-3xl font-extrabold">{getMetafieldValue(m.value)}</div>
                  <div className="text-sm text-brand-100 mt-1">{getMetafieldValue(m.label)}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {values.length > 0 && (
          <section className="mb-14">
            <SectionHeading title="Our Safety Values" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-white rounded-xl border border-ink-200 p-6">
                  <div className="text-2xl mb-2">🛡️</div>
                  <h3 className="font-semibold text-ink-900">{getMetafieldValue(v.title)}</h3>
                  {v.description && <p className="text-sm text-ink-500 mt-2">{getMetafieldValue(v.description)}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {training && (
          <section className="mb-14">
            <SectionHeading title="Training" />
            <div className="bg-white rounded-xl border border-ink-200 p-6 max-w-3xl">
              <p className="text-ink-600 whitespace-pre-line">{training}</p>
            </div>
          </section>
        )}

        {performance && (
          <section className="mb-14">
            <SectionHeading title="Performance" />
            <div className="bg-white rounded-xl border border-ink-200 p-6 max-w-3xl">
              <p className="text-ink-600 whitespace-pre-line">{performance}</p>
            </div>
          </section>
        )}

        <RelatedProducts products={safety?.metadata?.safety_equipment} title="Safety Equipment" />

        {relatedCaseStudies.length > 0 && (
          <section className="mt-12">
            <SectionHeading title="Related Case Studies" />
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