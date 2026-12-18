import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { HeroScrollSequence } from '@/components/hero-scroll-sequence'
import { HomeGalleryCarousel } from '@/components/home-gallery-carousel'
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Trophy, Users, Activity } from 'lucide-react'
import { getPublicSiteSettings } from '@/lib/site-settings-server'
import { getCdnUrl } from '@/lib/cdn-image'
import {
  TeamManager, PlayerManager, TournamentManager, ArticleManager,
  ARTICLE_CATEGORY_LABELS, articleExcerpt, articleDate,
} from '@/lib/data-manager'

export const revalidate = 3600

const pathways = [
  { href: '/tournaments', icon: Trophy, title: 'Tournaments', action: 'View tournaments' },
  { href: '/teams', icon: Users, title: 'Teams', action: 'Browse teams' },
  { href: '/players', icon: Activity, title: 'Player development', action: 'Find athletes' },
  { href: '/districts', icon: MapPin, title: 'District associations', action: 'Find your district' },
]

const gallery = [
  { alt: 'Sepaktakraw athlete attempting a spike', fallback: '/hero/gallery_1.jpg' },
  { alt: 'Sepaktakraw match near the net', fallback: '/hero/gallery_2.jpg' },
  { alt: 'Athlete competing on an indoor court', fallback: '/hero/gallery_3.jpg' },
  { alt: 'Players during a tournament', fallback: '/hero/gallery_4.jpg' },
  { alt: 'Indoor sports competition', fallback: '/hero/gallery_5.jpg' },
  { alt: 'Championship match', fallback: '/hero/gallery_6.jpg' },
  { alt: 'Team sports', fallback: '/hero/gallery_7.jpg' },
  { alt: 'Training session', fallback: '/hero.jpg' },
  { alt: 'Players on court', fallback: '/team.jpg' },
]

export default async function Home() {
  const [teams, players, tournaments, articles, settings] = await Promise.all([
    TeamManager.getAll(), PlayerManager.getAll(), TournamentManager.getAll(),
    ArticleManager.getPublished(), getPublicSiteSettings(),
  ])
  const news = articles.slice(0, 3)
  const stats = [
    { value: teams.length, label: 'Registered teams', href: '/teams' },
    { value: players.length, label: 'Athletes', href: '/players' },
    { value: tournaments.length, label: 'Tournaments', href: '/tournaments' },
  ]
  const carouselItems = gallery.map((item, index) => {
    const key = `home.gallery_${index + 1}`
    return { ...item, key, alt: settings[key]?.alt || item.alt, src: settings[key]?.url || item.fallback }
  })

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-[#f8f7f3]">
        <HeroScrollSequence
          title={settings['home.hero.title']?.text}
          subtitle={settings['home.hero.subtitle']?.text}
          mediaType={settings['home.hero.media_type']?.text}
          imageSrc={settings['home.hero.image']?.url}
          imageAlt={settings['home.hero.image']?.alt}
        />

        <section aria-label="Association at a glance" className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-200 px-3 sm:px-8 lg:px-10">
            {stats.map(({ value, label, href }) => (
              <Link key={href} href={href} className="group flex flex-col items-center gap-1 px-2 py-6 text-center text-[#101c2e] transition-colors hover:bg-slate-50 sm:py-8">
                <span className="text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">{value}</span>
                <span className="flex items-center gap-1 text-xs font-medium text-slate-600 sm:text-sm">{label}<ArrowUpRight size={13} className="hidden sm:block" /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <h2 className="mb-7 text-3xl font-extrabold tracking-tight text-[#101c2e] sm:text-4xl">Explore MSTA</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pathways.map(({ href, icon: Icon, title, action }, index) => (
              <Link key={href} href={href} className="group flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-amber-500 sm:p-6">
                <Icon size={21} className="mb-5 text-[#9a5009]" aria-hidden="true" />
                <h3 className="text-lg font-bold tracking-tight text-[#101c2e]">{settings[`home.focus_${index + 1}.title`]?.text || title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{settings[`home.focus_${index + 1}.desc`]?.text}</p>
                <span className="mt-5 flex items-center gap-2 text-sm font-bold text-[#183359]">{action}<ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.95fr_1fr] lg:gap-16 lg:px-10">
            <img
              src={getCdnUrl(settings['home.about.image']?.url || '/editorial/sport-detail.webp')}
              alt={settings['home.about.image']?.alt || 'Illustrative close-up of a woven sepaktakraw ball on an indoor court'}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover object-[center_63%] lg:aspect-[5/4]"
            />
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#101c2e] sm:text-5xl">{settings['home.about.title']?.text}</h2>
              <p className="mt-5 leading-relaxed text-slate-600">{settings['home.about.desc_1']?.text}</p>
              <p className="mt-4 leading-relaxed text-slate-600">{settings['home.about.desc_2']?.text}</p>
              <Link href="/about" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#101c2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d3553]">
                About the sport <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {news.length > 0 && (
          <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#101c2e] sm:text-4xl">Latest news</h2>
              <Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold text-[#183359] hover:underline">All news <ArrowRight size={15} /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {news.map(item => (
                <Link href={`/news?article=${encodeURIComponent(item.id)}`} key={item.id} className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-amber-500">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#101c2e]">
                    <img src={getCdnUrl(item.imageUrl || '/editorial/championship-court.webp')} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                      <span className="font-semibold text-[#87510f]">{ARTICLE_CATEGORY_LABELS[item.category] || item.category}</span>
                      <span className="inline-flex items-center gap-1"><CalendarDays size={13} />{articleDate(item)}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#101c2e] group-hover:underline">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{articleExcerpt(item.content, 125)}</p>
                    <span className="mt-5 flex items-center gap-2 text-sm font-bold text-[#183359]">Read update <ArrowRight size={15} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <HomeGalleryCarousel items={carouselItems} />

        <section className="bg-[#101c2e] text-white">
          <div className="relative isolate mx-auto overflow-hidden px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
            <img src={getCdnUrl(settings['home.cta.image']?.url || '/editorial/championship-court.webp')} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101c2e] via-[#101c2e]/90 to-[#101c2e]/50" />
            <div className="mx-auto max-w-[1200px]">
              <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">{settings['home.cta.title']?.text}</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-slate-200">{settings['home.cta.subtitle']?.text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/districts" className="inline-flex items-center gap-2 rounded-lg bg-[#f6aa43] px-5 py-3 text-sm font-bold text-[#101c2e] hover:bg-[#ffbd65]">Find your district <ArrowRight size={16} /></Link>
                <Link href="/tournaments" className="rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold hover:bg-white/10">View tournaments</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
