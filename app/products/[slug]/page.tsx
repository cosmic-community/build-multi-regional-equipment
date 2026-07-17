// app/products/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProduct, getMetafieldValue } from '@/lib/cosmic'
import RelatedProducts from '@/components/RelatedProducts'
import ProductGallery from '@/components/ProductGallery'
import CompareButton from '@/components/CompareButton'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const category = getMetafieldValue(product.metadata?.category)
  const description = getMetafieldValue(product.metadata?.description)
  const specs = product.metadata?.specifications || []
  const features = product.metadata?.features || []
  const faqs = product.metadata?.faqs || []
  const gallery = product.metadata?.gallery || []
  const featured = product.metadata?.featured_image

  const galleryImages = featured ? [featured, ...gallery] : gallery

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-sm text-ink-500 mb-6">
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-800">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ProductGallery images={galleryImages} alt={name} />

        <div>
          {category && (
            <span className="inline-block bg-brand-100 text-brand-700 text-xs font-medium px-2.5 py-1 rounded mb-3">
              {category}
            </span>
          )}
          <h1 className="text-3xl font-extrabold text-ink-900 mb-4">{name}</h1>
          {description && <p className="text-ink-600 mb-6 whitespace-pre-line">{description}</p>}

          {features.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-ink-800 mb-2">Features</h3>
              <ul className="space-y-1">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-600">
                    <span className="text-brand-600 mt-0.5">✓</span>
                    {getMetafieldValue(f)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-3 mb-8">
            <Link
              href="/contact"
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Request Quote
            </Link>
            <CompareButton product={product} />
          </div>
        </div>
      </div>

      {specs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-ink-900 mb-4">Specifications</h2>
          <div className="bg-white rounded-xl border border-ink-200 overflow-hidden">
            <dl>
              {specs.map((s, i) => (
                <div
                  key={i}
                  className={`flex justify-between px-5 py-3 ${i % 2 === 0 ? 'bg-ink-50' : 'bg-white'}`}
                >
                  <dt className="text-ink-500">{getMetafieldValue(s.label)}</dt>
                  <dd className="font-medium text-ink-800">{getMetafieldValue(s.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-ink-900 mb-4">FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-ink-200 p-4">
                <summary className="font-medium text-ink-800 cursor-pointer">
                  {getMetafieldValue(faq.question)}
                </summary>
                <p className="mt-2 text-ink-600 text-sm">{getMetafieldValue(faq.answer)}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <RelatedProducts products={product.metadata?.related_products} title="Related Products" />
      <RelatedProducts products={product.metadata?.safety_products} title="Safety Products" />
    </div>
  )
}