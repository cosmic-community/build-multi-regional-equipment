'use client'

import { useState } from 'react'
import { useRegion } from '@/components/RegionProvider'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ContactPage() {
  const { activeRegion } = useRegion()
  const [submitted, setSubmitted] = useState(false)

  const businessHours = getMetafieldValue(activeRegion?.metadata?.business_hours)
  const phone = getMetafieldValue(activeRegion?.metadata?.contact_phone)
  const brochureEnabled = activeRegion?.metadata?.brochure_enabled === true

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-4xl font-extrabold text-ink-900 mb-2">Contact Us</h1>
      <p className="text-ink-500 mb-10">Request a quote or get in touch with our team.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <div className="text-4xl mb-3">✅</div>
              <h2 className="text-xl font-bold text-ink-900">Thank you!</h2>
              <p className="text-ink-600 mt-2">Your message has been received. Our team will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-ink-200 p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">First Name *</label>
                  <input required type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Last Name *</label>
                  <input required type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Email *</label>
                  <input required type="email" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Phone *</label>
                  <input required type="tel" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Company</label>
                  <input type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Job Site City/State</label>
                  <input type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Zip Code</label>
                  <input type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Subject</label>
                  <input type="text" className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Message *</label>
                <textarea required rows={5} className="w-full px-3 py-2 border border-ink-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <label className="flex items-center gap-2 text-sm text-ink-600">
                <input type="checkbox" className="rounded border-ink-300" />
                Subscribe to our newsletter
              </label>
              {brochureEnabled && (
                <label className="flex items-center gap-2 text-sm text-ink-600">
                  <input type="checkbox" className="rounded border-ink-300" />
                  Request a product brochure
                </label>
              )}
              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div className="bg-white rounded-xl border border-ink-200 p-6">
            <h3 className="font-semibold text-ink-900 mb-3">Business Hours</h3>
            {businessHours ? (
              <p className="text-sm text-ink-600 whitespace-pre-line">{businessHours}</p>
            ) : (
              <p className="text-sm text-ink-500">Mon–Fri: 8:00 – 18:00</p>
            )}
          </div>
          {phone && (
            <div className="bg-white rounded-xl border border-ink-200 p-6">
              <h3 className="font-semibold text-ink-900 mb-2">Call Us</h3>
              <a href={`tel:${phone}`} className="text-brand-600 font-medium">📞 {phone}</a>
            </div>
          )}
          {activeRegion && (
            <div className="bg-brand-50 rounded-xl border border-brand-200 p-6">
              <p className="text-sm text-brand-800">
                You are viewing the{' '}
                <span className="font-semibold">
                  {getMetafieldValue(activeRegion.metadata?.region_name) || activeRegion.title}
                </span>{' '}
                region.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}