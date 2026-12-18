'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, ShieldCheck } from 'lucide-react'
import { getCdnUrl } from '@/lib/cdn-image'

interface HeroSlide {
  id: string
  image: string
  alt: string
  title: string
  subtitle: string
  primaryCta: { href: string; label: string }
  secondaryCta: { href: string; label: string }
  tabLabel: string
}

interface HeroScrollSequenceProps {
  title?: string
  subtitle?: string
  primaryCta?: { href: string; label: string }
  secondaryCta?: { href: string; label: string }
  mediaType?: string
  imageSrc?: string
  imageAlt?: string
}

export function HeroScrollSequence({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  mediaType = 'image',
  imageSrc,
  imageAlt,
}: HeroScrollSequenceProps) {
  const slides: HeroSlide[] = [
    {
      id: 'association',
      image: imageSrc || '/editorial/hero-action.webp',
      alt: imageAlt || 'Illustrative sports photograph of an athlete performing an aerial sepaktakraw strike',
      title: title || 'Maharashtra Sepaktakraw',
      subtitle: subtitle || 'Promoting the sport, developing athletes and supporting state championships across Maharashtra.',
      primaryCta: primaryCta || { href: '/tournaments', label: 'Explore tournaments' },
      secondaryCta: secondaryCta || { href: '/about', label: 'About MSTA' },
      tabLabel: 'Association',
    },
    {
      id: 'championships',
      image: '/editorial/championship-court.webp',
      alt: 'Illustrative indoor sepaktakraw competition court',
      title: 'State championships',
      subtitle: 'Explore official tournaments, championship records and district medal standings.',
      primaryCta: { href: '/tournaments', label: 'View championships' },
      secondaryCta: { href: '/districts', label: 'Medal standings' },
      tabLabel: 'Championships',
    },
    {
      id: 'athletes',
      image: '/editorial/sport-detail.webp',
      alt: 'Illustrative close-up of a sepaktakraw ball and indoor training court',
      title: 'Meet the athletes',
      subtitle: 'Discover Maharashtra’s registered athletes, teams and district associations.',
      primaryCta: { href: '/players', label: 'Athlete registry' },
      secondaryCta: { href: '/teams', label: 'Explore teams' },
      tabLabel: 'Athletes',
    },
  ]

  const [activeIndex, setActiveIndex] = useState(0)
  const [playVideo, setPlayVideo] = useState(false)
  const slide = slides[activeIndex]
  const selectSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length)
    setPlayVideo(false)
  }

  return (
    <section
      className="bg-[#101c2e] text-white"
      aria-label="Maharashtra Sepaktakraw Association"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); selectSlide(activeIndex + 1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); selectSlide(activeIndex - 1) }
      }}
    >
      <div className="relative mx-auto max-w-[1600px] overflow-hidden">
        <div className="relative flex flex-col lg:min-h-[580px] xl:min-h-[640px]">
          <div className="relative aspect-[16/10] sm:aspect-[2/1] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[65%] lg:aspect-auto">
            <img
              key={slide.id + slide.image}
              src={getCdnUrl(slide.image)}
              alt={slide.alt}
              fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
            {activeIndex === 0 && mediaType === 'video' && playVideo && (
              <video
                src="/hero/hero.mp4"
                poster={getCdnUrl(slide.image)}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                aria-label="Sepaktakraw action footage"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101c2e] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#101c2e] lg:via-[#101c2e]/15 lg:to-transparent" />
            {activeIndex === 0 && mediaType === 'video' && (
              <button onClick={() => setPlayVideo(!playVideo)} className="absolute right-4 bottom-4 z-20 flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/70 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-950" aria-label={playVideo ? 'Pause hero video' : 'Play hero video'}>
                {playVideo ? <Pause size={15} /> : <Play size={15} />}
                {playVideo ? 'Pause' : 'Play video'}
              </button>
            )}
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-10 pt-1 sm:px-8 sm:pb-14 lg:px-10 lg:py-20">
            <div className="max-w-[590px] lg:max-w-[48%]">
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-300 sm:text-sm">
                <ShieldCheck size={17} className="shrink-0" />
                Official governing body · STFI affiliated
              </p>
              <h1 className="max-w-2xl text-balance text-[clamp(2.4rem,5.2vw,5.25rem)] leading-[0.98] font-extrabold tracking-[-0.055em] text-white">
                {slide.title}
              </h1>
              <div className="mt-6 h-1 w-12 rounded-full bg-[#f6aa43]" />
              <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
                {slide.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={slide.primaryCta.href} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#f6aa43] px-5 text-sm font-bold text-[#101c2e] transition-colors hover:bg-[#ffbd65] sm:px-6">
                  {slide.primaryCta.label} <ArrowRight size={17} />
                </Link>
                <Link href={slide.secondaryCta.href} className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:px-6">
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/15 bg-[#101c2e]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <div className="flex min-w-0 flex-1 gap-5 overflow-x-auto sm:gap-8" aria-label="Hero highlights">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => selectSlide(index)}
                  aria-current={activeIndex === index ? 'true' : undefined}
                  className={`whitespace-nowrap border-t-2 px-0 py-4 text-[11px] font-semibold transition-colors sm:text-sm ${activeIndex === index ? 'border-amber-300 text-amber-300' : 'border-transparent text-slate-300 hover:text-white'}`}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>
            <div className="flex shrink-0 gap-1.5">
              <button onClick={() => selectSlide(activeIndex - 1)} aria-label="Previous hero highlight" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => selectSlide(activeIndex + 1)} aria-label="Next hero highlight" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
