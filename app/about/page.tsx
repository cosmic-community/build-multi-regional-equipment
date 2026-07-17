import { getCompanyInfo, getMetafieldValue } from '@/lib/cosmic'
import SectionHeading from '@/components/SectionHeading'

export const metadata = {
  title: 'About — R-Rentals EU',
}

export default async function AboutPage() {
  const info = await getCompanyInfo()

  const overview = getMetafieldValue(info?.metadata?.overview)
  const hero = info?.metadata?.hero_image
  const branches = info?.metadata?.branch_locations || []
  const stats = info?.metadata?.business_statistics || []
  const awards = info?.metadata?.awards || []

  return (
    <div>
      <section className="relative bg-ink-900 text-white overflow-hidden">
        {hero?.imgix_url && (
          <img
            src={`${hero.imgix_url}?w=2000&h=700&fit=crop&auto=format,compress`}
            alt="About R-Rentals EU"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <h1 className="text-4xl font-extrabold">About R-Rentals EU</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {overview && (
          <div className="max-w-3xl mb-12">
            <p className="text-lg text-ink-600 whitespace-pre-line">{overview}</p>
          </div>
        )}

        {stats.length > 0 && (
          <section className="mb-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="bg-white rounded-xl border border-ink-200 p-6 text-center">
                  <div className="text-3xl font-extrabold text-brand-600">{getMetafieldValue(s.value)}</div>
                  <div className="text-sm text-ink-500 mt-1">{getMetafieldValue(s.label)}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {branches.length > 0 && (
          <section className="mb-14">
            <SectionHeading title="Branch Locations" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {branches.map((b, i) => (
                <div key={i} className="bg-white rounded-xl border border-ink-200 p-6">
                  <h3 className="font-semibold text-ink-900">{getMetafieldValue(b.name)}</h3>
                  {b.country && <p className="text-xs text-brand-600 mt-0.5">{getMetafieldValue(b.country)}</p>}
                  {b.address && <p className="text-sm text-ink-500 mt-2 whitespace-pre-line">{getMetafieldValue(b.address)}</p>}
                  {b.phone && <p className="text-sm text-ink-600 mt-2">📞 {getMetafieldValue(b.phone)}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {awards.length > 0 && (
          <section>
            <SectionHeading title="Awards & Recognitions" />
            <div className="space-y-3">
              {awards.map((a, i) => (
                <div key={i} className="bg-white rounded-xl border border-ink-200 p-5 flex items-start gap-4">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <h3 className="font-semibold text-ink-900">
                      {getMetafieldValue(a.title)}
                      {a.year && <span className="text-ink-400 font-normal"> · {getMetafieldValue(a.year)}</span>}
                    </h3>
                    {a.description && <p className="text-sm text-ink-500 mt-1">{getMetafieldValue(a.description)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}