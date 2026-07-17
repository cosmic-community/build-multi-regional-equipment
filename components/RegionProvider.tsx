'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { Region } from '@/types'

interface RegionContextValue {
  regions: Region[]
  activeRegion: Region | null
  activeLanguage: string
  setActiveRegion: (region: Region) => void
  setActiveLanguage: (lang: string) => void
}

const RegionContext = createContext<RegionContextValue | null>(null)

export function RegionProvider({
  regions,
  children,
}: {
  regions: Region[]
  children: React.ReactNode
}) {
  const [activeRegion, setActiveRegionState] = useState<Region | null>(null)
  const [activeLanguage, setActiveLanguage] = useState<string>('EN')

  useEffect(() => {
    if (regions.length === 0) return
    const savedSlug = typeof window !== 'undefined' ? localStorage.getItem('active-region') : null
    const found = savedSlug ? regions.find((r) => r.slug === savedSlug) : null
    const initial = found || regions[0] || null
    if (initial) {
      setActiveRegionState(initial)
      setActiveLanguage(initial.metadata?.default_language || 'EN')
    }
  }, [regions])

  const setActiveRegion = (region: Region) => {
    setActiveRegionState(region)
    setActiveLanguage(region.metadata?.default_language || 'EN')
    if (typeof window !== 'undefined') {
      localStorage.setItem('active-region', region.slug)
    }
  }

  return (
    <RegionContext.Provider
      value={{ regions, activeRegion, activeLanguage, setActiveRegion, setActiveLanguage }}
    >
      {children}
    </RegionContext.Provider>
  )
}

export function useRegion() {
  const ctx = useContext(RegionContext)
  if (!ctx) {
    throw new Error('useRegion must be used within RegionProvider')
  }
  return ctx
}