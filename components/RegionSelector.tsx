'use client'

import { useState } from 'react'
import { useRegion } from '@/components/RegionProvider'
import { getMetafieldValue } from '@/lib/cosmic'

export default function RegionSelector() {
  const { regions, activeRegion, activeLanguage, setActiveRegion, setActiveLanguage } = useRegion()
  const [open, setOpen] = useState(false)

  if (regions.length === 0) return null

  const languages = ((): string[] => {
    if (!activeRegion) return ['EN']
    const langs = activeRegion.metadata?.available_languages
    if (Array.isArray(langs)) return langs
    if (typeof langs === 'string' && langs.length > 0) return langs.split(',').map((l) => l.trim())
    return [activeRegion.metadata?.default_language || 'EN']
  })()

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-sm font-medium text-ink-700 hover:text-brand-600 transition-colors"
      >
        <span>🌍</span>
        <span>{activeRegion ? getMetafieldValue(activeRegion.metadata?.region_name) || activeRegion.title : 'Region'}</span>
        <span className="text-xs text-ink-400">({activeLanguage})</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-ink-200 z-50 overflow-hidden">
          <div className="px-3 py-2 text-xs font-semibold text-ink-400 uppercase tracking-wide border-b border-ink-100">
            Select Region
          </div>
          {regions.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                setActiveRegion(r)
                setOpen(false)
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-brand-50 transition-colors ${
                activeRegion?.id === r.id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink-700'
              }`}
            >
              {getMetafieldValue(r.metadata?.region_name) || r.title}
            </button>
          ))}

          <div className="px-3 py-2 text-xs font-semibold text-ink-400 uppercase tracking-wide border-t border-ink-100">
            Language
          </div>
          <div className="flex flex-wrap gap-1 px-3 pb-3">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-2 py-1 text-xs rounded border transition-colors ${
                  activeLanguage === lang
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-ink-600 border-ink-200 hover:border-brand-400'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}