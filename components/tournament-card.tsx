import { Trophy, MapPin, Calendar, ArrowRight } from 'lucide-react'
import { getCdnUrl } from '@/lib/cdn-image'

interface TournamentCardProps {
  id: string
  name: string
  startDate: string
  endDate: string
  location: string
  status: 'upcoming' | 'ongoing' | 'completed'
  teamsCount: number
  imageUrl?: string
  onViewDetails?: () => void
}

const STATUS_STYLES = {
  upcoming: 'bg-blue-600 text-white',
  ongoing: 'bg-emerald-500 text-white',
  completed: 'bg-slate-700 text-white',
}

export function TournamentCard({
  id,
  name,
  startDate,
  endDate,
  location,
  status,
  teamsCount,
  imageUrl,
  onViewDetails,
}: TournamentCardProps) {
  const displayImage = imageUrl || '/editorial/championship-court.webp'

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#101c2e]">
        <img src={getCdnUrl(displayImage)} alt="" loading="lazy" className="h-full w-full object-cover" />
        {/* Status badge */}
        <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider shadow-lg ${STATUS_STYLES[status]}`}>
          {status}
        </span>

      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-4 text-lg font-bold leading-tight text-[#101c2e]">{name}</h3>
        <div className="space-y-2.5 mb-5 flex-1">
          <div className="flex items-center gap-2.5 text-slate-500 text-sm">
            <Calendar size={14} className="text-[#87510f] shrink-0" />
            <span>{startDate} — {endDate}</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-500 text-sm">
            <MapPin size={14} className="text-[#87510f] shrink-0" />
            <span className="break-words">{location}</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-500 text-sm">
            <Trophy size={14} className="text-[#87510f] shrink-0" />
            <span className="font-semibold text-slate-700">Capacity: {teamsCount} teams</span>
          </div>
        </div>

        {onViewDetails && <button
          onClick={onViewDetails}
          className="inline-flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-4 text-left text-sm font-semibold text-[#183359] hover:underline"
        >
          View details <ArrowRight size={16} />
        </button>}
      </div>
    </article>
  )
}
