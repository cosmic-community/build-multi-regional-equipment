'use client'

import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Products', href: '/products' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Safety & Responsibility', href: '/safety' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer({ settings }: { settings: SiteSettings | null }) {
  const downloads = settings?.metadata?.download_center || []
  const socials = settings?.metadata?.social_links || []

  const scrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const openCookieSettings = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cookie-consent')
      window.location.reload()
    }
  }

  return (
    <footer className="bg-ink-900 text-ink-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-extrabold mb-3">R-Rentals EU</h3>
          <p className="text-sm text-ink-400">
            Multi-regional equipment rental across Europe. Pumps, tanks, drainage, filtration and safety equipment.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Navigation</h4>
          <ul className="space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Download Center</h4>
          <ul className="space-y-2">
            {downloads.length > 0 ? (
              downloads.map((d, i) => (
                <li key={i}>
                  <a
                    href={getMetafieldValue(d.url) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-white transition-colors"
                  >
                    ⬇ {getMetafieldValue(d.label)}
                  </a>
                </li>
              ))
            ) : (
              <>
                <li className="text-sm text-ink-500">Brochure</li>
                <li className="text-sm text-ink-500">Guides</li>
                <li className="text-sm text-ink-500">Case Studies</li>
              </>
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Connect</h4>
          <div className="flex flex-wrap gap-3 mb-4">
            {socials.map((s, i) => (
              <a
                key={i}
                href={getMetafieldValue(s.url) || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-white transition-colors capitalize"
              >
                {getMetafieldValue(s.platform)}
              </a>
            ))}
          </div>
          <button onClick={openCookieSettings} className="text-xs text-ink-400 hover:text-white underline block mb-2">
            Cookie settings
          </button>
          <button onClick={scrollTop} className="text-xs text-ink-400 hover:text-white underline">
            ↑ Back to top
          </button>
        </div>
      </div>
      <div className="border-t border-ink-800 py-4 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} R-Rentals EU. All rights reserved.
      </div>
    </footer>
  )
}