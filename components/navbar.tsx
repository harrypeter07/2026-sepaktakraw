'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { useSiteSettings } from '@/lib/site-settings'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Tournaments', href: '/tournaments' },
  { label: 'Teams', href: '/teams' },
  { label: 'Players', href: '/players' },
  { label: 'Districts', href: '/districts' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const { user, signOut, isAdmin } = useAuth()
  const { img, txt } = useSiteSettings()
  const logo = img('site.logo', '/msta-logo.png')
  const isOpen = openPath === pathname

  useEffect(() => {
    if (!isOpen) return
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpenPath(null)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [isOpen])

  return (
    <nav ref={navRef} aria-label="Main navigation" className="sticky top-0 z-50 border-b border-slate-200 bg-white text-[#101c2e]" onKeyDown={event => {
      if (event.key === 'Escape' && isOpen) {
        setOpenPath(null)
        toggleRef.current?.focus()
      }
    }}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link href="/" onClick={() => setOpenPath(null)} className="flex min-w-0 items-center gap-2.5">
          <img src={logo} alt="" width="40" height="40" className="size-10 shrink-0 rounded-full object-contain" />
          <span className="max-w-44 text-[12px] font-bold leading-[1.2] sm:text-sm">{txt('site.navbar_brand', 'Maharashtra Sepaktakraw Association')}</span>
        </Link>
        <button ref={toggleRef} type="button" onClick={() => setOpenPath(isOpen ? null : pathname)} aria-expanded={isOpen} aria-controls="primary-links" aria-label={isOpen ? 'Close menu' : 'Open menu'} className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50 xl:hidden">
          {isOpen ? <X size={19} /> : <Menu size={19} />}<span className="hidden min-[365px]:inline">Menu</span>
        </button>

        <div id="primary-links" className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b border-slate-200 bg-white px-5 py-3 shadow-lg sm:px-8 xl:static xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-1.5 xl:overflow-visible xl:border-0 xl:p-0 xl:shadow-none`}>
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
            return <Link key={href} href={href} onClick={() => setOpenPath(null)} aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold transition-colors xl:px-2.5 ${active ? 'bg-amber-50 text-[#79440d]' : 'text-slate-700 hover:bg-slate-100 hover:text-[#101c2e]'} ${href === '/contact' && !active ? 'xl:bg-[#101c2e] xl:text-white xl:hover:bg-[#1d3553]' : ''}`}>
              {label}{href === '/contact' && <ArrowUpRight size={14} className="hidden xl:block" />}
            </Link>
          })}
          {user && (
            <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-200 pt-2 xl:mt-0 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-2">
              {isAdmin() && <Link href="/admin" onClick={() => setOpenPath(null)} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold hover:bg-slate-100"><LayoutDashboard size={16} />Admin</Link>}
              <button onClick={() => { setOpenPath(null); void signOut() }} className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold hover:bg-slate-100"><LogOut size={16} />Sign out</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
