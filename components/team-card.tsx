import { Users, MapPin, Calendar, ArrowRight } from 'lucide-react'
import { getCdnUrl } from '@/lib/cdn-image'

interface TeamCardProps {
  id: string
  name: string
  location: string
  coach: string
  playerCount: number
  established: string
  logoUrl?: string
  onViewRoster?: () => void
}

export function TeamCard({
  id,
  name,
  location,
  coach,
  playerCount,
  established,
  logoUrl,
  onViewRoster,
}: TeamCardProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-4 p-5">
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={getCdnUrl(logoUrl)} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
          ) : (
            <span className="font-bold text-[#183359]">{initials}</span>
          )}
        </div>
        <h3 className="break-words text-lg font-bold leading-tight text-[#101c2e]">{name}</h3>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5">
        <div className="space-y-2 mb-6 flex-1">
          <div className="flex items-center gap-2.5 text-slate-600 text-sm">
            <MapPin size={14} className="text-[#87510f] shrink-0" />
            <span className="break-words">{location}</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-600 text-sm">
            <Users size={14} className="text-[#87510f] shrink-0" />
            <span className="font-semibold text-slate-800">{playerCount} players</span>
          </div>
          {established && <div className="flex items-center gap-2.5 text-slate-500 text-sm">
            <Calendar size={14} className="text-[#87510f] shrink-0" />
            <span>Est. {established}</span>
          </div>}
          {coach && <div className="text-slate-500 text-sm border-t border-slate-100 pt-2.5 mt-2.5">
            <span className="text-slate-400 font-medium">Head Coach:</span>{' '}
            <span className="font-semibold text-slate-800">{coach}</span>
          </div>}
        </div>

        {onViewRoster && <button
          onClick={onViewRoster}
          className="inline-flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-4 text-left text-sm font-semibold text-[#183359] hover:underline"
        >
          View roster <ArrowRight size={16} />
        </button>}
      </div>
    </article>
  )
}
