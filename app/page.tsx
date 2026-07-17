import Link from 'next/link'
import { getHomepage, getMetafieldValue } from '@/lib/cosmic'
import SectionHeading from '@/components/SectionHeading'
import SolutionCard from '@/components/SolutionCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import WhatsNewSection from '@/components/WhatsNewSection'

export default async function HomePage() {
  const homepage = await getHomepage()

  const heroHeadline = getMetafieldValue(homepage?.metadata?.hero_headline) || 'Equipment Rental Across Europe'
  const heroSub = getMetafieldValue(homepage?.metadata?.hero_subheadline) || 'Pumps, tanks, drainage, filtration and safety equipment — available in France, Germany, the UK and the Netherlands.'
  const heroCtaLabel = getMetafieldValue(homepage?.metadata?.hero_cta_label) || 'Browse Equipment'
  const heroCtaLink = getMetafieldValue(homepage?.metadata?.hero_cta_link) || '/products'
  const heroImage = homepage?.metadata?.hero_image

  const whatsNew = homepage?.metadata?.whats_new_products || []
  const featuredSolutions = homepage?.metadata?.featured_solutions || []
  const featuredCaseStudies = homepage?.metadata?.featured_case_studies || []

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink-900 text-white overflow-hidden">
        {heroImage?.imgix_url && (
          <img
            src={`${heroImage.imgix_url}?w=2000&h=1000&fit=crop&auto=format,compress`}
            alt="Equipment rental"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              {heroHeadline}
            </h1>
            <p className="mt-6 text-lg text-ink-200">{heroSub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={heroCtaLink}
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                {heroCtaLabel}
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-semibold px-6 py-3 rounded-lg transition-colors border border-white/20"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What's New */}
      {whatsNew.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <SectionHeading title="What's New" subtitle="Explore our latest equipment additions." />
          <WhatsNewSection products={whatsNew} />
        </section>
      )}

      {/* Featured Solutions */}
      {featuredSolutions.length > 0 && (
        <section className="bg-white border-y border-ink-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="flex items-center justify-between mb-8">
              <SectionHeading title="Solutions" subtitle="Industry-specific equipment solutions." />
              <Link href="/solutions" className="hidden sm:inline text-brand-600 font-medium hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSolutions.map((s) => {
                if (!s || !s.slug) return null
                return <SolutionCard key={s.id} solution={s} />
              })}
            </div>
          </div>
        </section>
      )}

      {/* Featured Case Studies */}
      {featuredCaseStudies.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center justify-between mb-8">
            <SectionHeading title="Case Studies" subtitle="See how our equipment solved real challenges." />
            <Link href="/case-studies" className="hidden sm:inline text-brand-600 font-medium hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCaseStudies.map((cs) => {
              if (!cs || !cs.slug) return null
              return <CaseStudyCard key={cs.id} caseStudy={cs} />
            })}
          </div>
        </section>
      )}
    </div>
  )
}