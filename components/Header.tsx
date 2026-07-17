'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { SiteSettings, Region } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import RegionSelector from '@/components/RegionSelector'
import CompareBar from '@/components/CompareBar'

const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Products', href: '/products' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Safety & Responsibility', href: '/safety' },
  { label: 'Career', href: '/career' },
  { label: 'Contact', href: '/contact' },
]

export default function Header({
  settings,
}: {
  settings: SiteSettings | null
  regions: Region[]
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const logo = settings?.metadata?.logo
  const phone = getMetafieldValue(settings?.metadata?.contact_phone)

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-ink-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            {logo?.imgix_url ? (
              <img
                src={`${logo.imgix_url}?w=200&h=80&fit=max&auto=format,compress`}
                alt="R-Rentals EU"
                className="h-9 w-auto"
              />
            ) : (
              <span className="text-xl font-extrabold text-brand-700">R-Rentals<span className="text-ink-900"> EU</span></span>
            )}
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-700 hover:text-brand-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {phone && (
              <a href={`tel:${phone}`} className="text-sm font-medium text-ink-600 hover:text-brand-600">
                📞 {phone}
              </a>
            )}
            <RegionSelector />
            <Link
              href="/contact"
              className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Request Quote
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-ink-700"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-200 bg-white px-4 py-4 space-y-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-ink-700 hover:text-brand-600"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-ink-100">
            <RegionSelector />
          </div>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-brand-600 text-white text-sm font-semibold px-4 py-2 rounded-lg mt-2"
          >
            Request Quote
          </Link>
        </div>
      )}
      <CompareBar />
    </header>
  )
}