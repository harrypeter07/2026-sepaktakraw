'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { TournamentManager, Tournament } from '@/lib/data-manager'
import { TournamentCard } from '@/components/tournament-card'
import { Button } from '@/components/ui/button'
import { Trophy, Plus, Edit2, Trash2, Loader2, Link2 } from 'lucide-react'

export default function TournamentsAdminPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [loadError, setLoadError] = useState(false)

  const loadData = async () => {
    setIsLoaded(false)
    setLoadError(false)
    try {
      const data = await TournamentManager.getAll()
      setTournaments(data)
    } catch (err) {
      console.error('Error loading tournaments:', err)
      setLoadError(true)
    } finally {
      setIsLoaded(true)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this tournament?')) {
      try {
        await TournamentManager.delete(id)
        setTournaments(prev => prev.filter(t => t.id !== id))
      } catch (err) {
        alert('Failed to delete tournament')
      }
    }
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Topbar Header */}
      <header className="min-h-16 border-b bg-white flex flex-wrap gap-2 items-center justify-between px-3 py-3 sm:px-6 shrink-0 shadow-sm">
        <div>
          <h1 className="font-bold text-slate-800 text-lg sm:text-xl">Tournaments Manager</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/" 
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-100 transition flex items-center gap-1"
          >
            <Link2 size={12} />
            View Website
          </Link>
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-9 text-xs">
            <Link href="/admin/tournaments/new" className="flex items-center gap-1">
              <Plus size={14} /> Add Tournament
            </Link>
          </Button>
        </div>
      </header>

      {/* Main content view */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-8 bg-slate-50/50">
        {loadError ? (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
            Unable to load tournaments. <button className="font-bold underline" onClick={loadData}>Retry</button>
          </div>
        ) : !isLoaded ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="animate-spin h-8 w-8 text-blue-600 mb-3" />
            <p className="text-sm font-semibold">Loading tournaments...</p>
          </div>
        ) : tournaments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tournaments.map(tournament => (
              <div key={tournament.id} className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition">
                <TournamentCard {...tournament} />
                <div className="border-t p-4 flex gap-2 bg-slate-50">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="flex-1 flex items-center justify-center gap-1.5 h-9 text-xs"
                  >
                    <Link href={`/admin/tournaments/${tournament.id}`}>
                      <Edit2 size={12} /> Edit Details
                    </Link>
                  </Button>
                  <Button
                    onClick={() => handleDelete(tournament.id)}
                    variant="destructive"
                    size="sm"
                    className="flex-1 flex items-center justify-center gap-1.5 h-9 text-xs"
                  >
                    <Trash2 size={12} /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border bg-white rounded-xl text-slate-400">
            <Trophy className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <p className="font-semibold text-slate-500">No Tournaments Registered</p>
            <p className="text-xs mt-1">Click "Add Tournament" to register a tournament.</p>
          </div>
        )}
      </div>
    </div>
  )
}
