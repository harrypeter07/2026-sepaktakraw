'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/image-upload'

interface TournamentFormProps {
  onClose: () => void
  onSubmit: (data: TournamentFormData) => Promise<void>
  initialData?: TournamentFormData
}

export interface TournamentFormData {
  name: string
  startDate: string
  endDate: string
  location: string
  status: 'upcoming' | 'ongoing' | 'completed'
  teamsCount: string
  imageUrl?: string
  description?: string
  organizer?: string
  prizePool?: string
  format?: 'league' | 'knockout' | 'group_stage'
}

export function TournamentForm({ onClose, onSubmit, initialData }: TournamentFormProps) {
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<TournamentFormData>(
    initialData || {
      name: '',
      startDate: '',
      endDate: '',
      location: '',
      status: 'upcoming',
      teamsCount: '',
      imageUrl: '',
      description: '',
      organizer: '',
      prizePool: '',
      format: 'league',
    }
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving || !(formData.name && formData.startDate && formData.endDate && formData.location && formData.teamsCount)) return
    setSaving(true)
    try {
      await onSubmit(formData)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="w-full rounded-xl border-slate-200 bg-white shadow-none">
        <form onSubmit={handleSubmit} className="space-y-5 px-4 sm:px-6">
          <ImageUpload
            label="Tournament Banner"
            folder="tournaments"
            shape="banner"
            value={formData.imageUrl}
            onChange={(url) => setFormData({ ...formData, imageUrl: url })}
          />

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Tournament Name
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              required
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Start Date
              <input
                type="text"
                placeholder="e.g., Jan 15"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">End Date
              <input
                type="text"
                placeholder="e.g., Feb 28"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Location
            <input
              type="text"
              placeholder="e.g., Mumbai, Maharashtra"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              required
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Status
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Team Capacity
              <input
                type="number"
                value={formData.teamsCount}
                onChange={(e) => setFormData({ ...formData, teamsCount: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Format
              <select
                value={formData.format}
                onChange={(e) => setFormData({ ...formData, format: e.target.value as any })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              >
                <option value="league">League</option>
                <option value="knockout">Knockout</option>
                <option value="group_stage">Group Stage</option>
              </select>
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Prize Pool (₹)
              <input
                type="number"
                placeholder="e.g., 500000"
                value={formData.prizePool}
                onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Organizer
            <input
              type="text"
              placeholder="e.g., Maharashtra Sepaktakraw Association"
              value={formData.organizer}
              onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Description
            <textarea
              rows={4}
              placeholder="Tournament overview shown in the detail dialog…"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
            />
          </label>

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="bg-[#101c2e] text-white hover:bg-[#1d3553]">
              {saving ? 'Saving…' : initialData ? 'Update Tournament' : 'Create Tournament'}
            </Button>
          </div>
        </form>
    </Card>
  )
}
