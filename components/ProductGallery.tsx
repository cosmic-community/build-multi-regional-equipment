'use client'

import { useState } from 'react'
import type { CosmicImage } from '@/types'

export default function ProductGallery({ images, alt }: { images: CosmicImage[]; alt: string }) {
  const [active, setActive] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[4/3] bg-ink-100 rounded-xl flex items-center justify-center text-5xl">
        ⚙️
      </div>
    )
  }

  const activeImage = images[active] || images[0]

  return (
    <div>
      <div className="aspect-[4/3] bg-ink-100 rounded-xl overflow-hidden mb-3">
        {activeImage?.imgix_url && (
          <img
            src={`${activeImage.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
            alt={alt}
            width={600}
            height={450}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                i === active ? 'border-brand-600' : 'border-transparent'
              }`}
            >
              {img?.imgix_url && (
                <img
                  src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                  alt={`${alt} ${i + 1}`}
                  width={100}
                  height={100}
                  className="w-full h-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}