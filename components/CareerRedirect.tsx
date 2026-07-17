'use client'

import { useEffect } from 'react'

export default function CareerRedirect({ url }: { url: string }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = url
    }, 2500)
    return () => clearTimeout(timer)
  }, [url])

  return null
}