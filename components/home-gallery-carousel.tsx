'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getCdnUrl } from '@/lib/cdn-image'

interface GalleryItem {
  key: string
  alt: string
  src: string
  fallback: string
}

interface HomeGalleryCarouselProps {
  items: GalleryItem[]
}

export function HomeGalleryCarousel({ items }: HomeGalleryCarouselProps) {
  const galleryRef = useRef<HTMLDivElement>(null)

  const scrollGallery = (dir: 'left' | 'right') => {
    const gallery = galleryRef.current
    if (!gallery) return
    const distance = Math.max(220, Math.round(gallery.clientWidth * 0.65))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gallery.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <section className="bg-white py-12 sm:py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-6 flex items-center justify-between">
        <div>
          <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#101c2e] tracking-tight">
            Photo gallery
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scrollGallery('left')}
            className="h-10 w-10 rounded-full border border-slate-200 text-[#101c2e] hover:bg-slate-100 flex items-center justify-center transition"
            aria-label="Previous gallery image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scrollGallery('right')}
            className="h-10 w-10 rounded-full border border-slate-200 text-[#101c2e] hover:bg-slate-100 flex items-center justify-center transition"
            aria-label="Next gallery image"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={galleryRef}
        tabIndex={0}
        role="region"
        aria-label="Scrollable photo gallery"
        className="mx-auto flex max-w-7xl snap-x gap-3 overflow-x-auto px-5 pb-3 sm:px-8 lg:px-10"
      >
        {items.map((item) => (
          <div
            key={item.key}
            className="aspect-[4/3] w-52 shrink-0 snap-start overflow-hidden rounded-lg bg-slate-100 sm:w-64"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getCdnUrl(item.src)}
              alt={item.alt}
              loading="lazy"
              onError={(e) => {
                if (e.currentTarget.getAttribute('src') !== item.fallback) e.currentTarget.src = item.fallback
              }}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default HomeGalleryCarousel
