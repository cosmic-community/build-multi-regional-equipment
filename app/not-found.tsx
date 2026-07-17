import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-4">🔍</div>
      <h1 className="text-3xl font-extrabold text-ink-900 mb-3">Page Not Found</h1>
      <p className="text-ink-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Link
        href="/"
        className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}