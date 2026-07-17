'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { Product } from '@/types'

interface CompareContextValue {
  selected: Product[]
  toggle: (product: Product) => void
  isSelected: (id: string) => boolean
  clear: () => void
}

const CompareContext = createContext<CompareContextValue | null>(null)

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<Product[]>([])

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('compare-products') : null
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Product[]
        setSelected(parsed)
      } catch (e) {
        // ignore
      }
    }
  }, [])

  const persist = (items: Product[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('compare-products', JSON.stringify(items))
    }
  }

  const toggle = (product: Product) => {
    setSelected((prev) => {
      const exists = prev.some((p) => p.id === product.id)
      let next: Product[]
      if (exists) {
        next = prev.filter((p) => p.id !== product.id)
      } else {
        if (prev.length >= 4) {
          next = prev
        } else {
          next = [...prev, product]
        }
      }
      persist(next)
      return next
    })
  }

  const isSelected = (id: string) => selected.some((p) => p.id === id)

  const clear = () => {
    setSelected([])
    persist([])
  }

  return (
    <CompareContext.Provider value={{ selected, toggle, isSelected, clear }}>
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) {
    throw new Error('useCompare must be used within CompareProvider')
  }
  return ctx
}