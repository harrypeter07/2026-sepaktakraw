'use client'

import { useSiteSettings } from '@/lib/site-settings'
import { getCdnUrl } from '@/lib/cdn-image'

interface PageHeroProps {
  imageKey?: string
  kicker?: string
  title: string
  subtitle?: string
}

export function PageHero({ imageKey, kicker, title, subtitle }: PageHeroProps) {
  const { img, txt, alt } = useSiteSettings()

  const prefix = imageKey && imageKey.includes('.') ? imageKey.substring(0, imageKey.lastIndexOf('.')) : ''
  const titleKey = prefix ? `${prefix}.title` : ''
  const subtitleKey = prefix ? `${prefix}.subtitle` : ''

  // Background image is admin-editable per page. When none is set, the section
  // falls back to a branded dark sports gradient.
  const displayImage = imageKey ? img(imageKey) : ''
  const displayTitle = titleKey ? txt(titleKey, title) : title
  const displaySubtitle = subtitleKey ? txt(subtitleKey, subtitle) : subtitle

  return (
    <section className="relative isolate overflow-hidden bg-[#101c2e] text-white min-h-[240px] sm:min-h-[310px] flex items-center">
      {displayImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getCdnUrl(displayImage)}
          alt={imageKey ? alt(imageKey, '') : 'Section banner'}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-75"
        />
      ) : (
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(rgba(37,99,235,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.10)_1px,transparent_1px)] bg-[size:48px_48px]" />
      )}
      {/* Sleek sports cinematic vignette overlay — vivid image, high contrast text */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101c2e] via-[#101c2e]/80 to-[#101c2e]/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101c2e]/75 via-transparent to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-10 relative z-10">
        {kicker && (
          <span className="text-amber-300 text-xs sm:text-sm font-semibold tracking-wide mb-4 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            {kicker}
          </span>
        )}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl max-w-3xl drop-shadow-md">
          {displayTitle}
        </h1>
        {displaySubtitle && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-100 leading-relaxed drop-shadow-sm">
            {displaySubtitle}
          </p>
        )}
      </div>
    </section>
  )
}
