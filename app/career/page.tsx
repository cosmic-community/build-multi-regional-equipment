import { getSiteSettings, getMetafieldValue } from '@/lib/cosmic'
import CareerRedirect from '@/components/CareerRedirect'

export const metadata = {
  title: 'Careers — R-Rentals EU',
}

export default async function CareerPage() {
  const settings = await getSiteSettings()
  const url = getMetafieldValue(settings?.metadata?.career_redirect_url) || 'https://join.com'

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="text-5xl mb-4">💼</div>
      <h1 className="text-3xl font-extrabold text-ink-900 mb-3">Join Our Team</h1>
      <p className="text-ink-500 mb-8">
        We're redirecting you to our careers portal. If you're not redirected automatically, click the button below.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        View Open Positions →
      </a>
      <CareerRedirect url={url} />
    </div>
  )
}