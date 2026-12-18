import { ArrowRight } from 'lucide-react'
import { getCdnUrl } from '@/lib/cdn-image'

interface PlayerCardProps {
  id: string
  name: string
  position: string
  team: string
  jerseyNumber: number
  height?: string
  weight?: string
  photoUrl?: string
  onViewProfile?: () => void
}

const positions: Record<string, string> = {
  Tekong: 'bg-sky-50 text-sky-900',
  Killer: 'bg-orange-50 text-orange-900',
  Feeder: 'bg-emerald-50 text-emerald-900',
}

export function PlayerCard({ name, position, team, jerseyNumber, height, weight, photoUrl, onViewProfile }: PlayerCardProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()
  const hasPhoto = photoUrl && !photoUrl.startsWith('/players/') && !photoUrl.includes('/hero/') && !photoUrl.includes('placeholder')

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#101c2e] text-lg font-bold text-amber-300">
          {hasPhoto ? <img src={getCdnUrl(photoUrl)} alt="" loading="lazy" className="h-full w-full object-cover" /> : initials}
        </div>
        <div className="min-w-0">
          <h3 className="break-words text-lg font-bold leading-tight text-[#101c2e]">{name}</h3>
          {team && <p className="mt-1 break-words text-sm text-slate-600">{team}</p>}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
        {position && <span className={`rounded-md px-2.5 py-1 ${positions[position] || 'bg-slate-100 text-slate-800'}`}>{position}</span>}
        {jerseyNumber > 0 && <span className="text-slate-600">Jersey {jerseyNumber}</span>}
      </div>
      {(height || weight) && <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {height && <div><dt className="text-xs text-slate-500">Height</dt><dd className="font-medium text-slate-800">{height}</dd></div>}
        {weight && <div><dt className="text-xs text-slate-500">Weight</dt><dd className="font-medium text-slate-800">{weight}</dd></div>}
      </dl>}
      {onViewProfile && <button type="button" onClick={onViewProfile} className="mt-4 inline-flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-left text-sm font-semibold text-[#183359] hover:underline">
        View profile <ArrowRight size={16} />
      </button>}
    </article>
  )
}
