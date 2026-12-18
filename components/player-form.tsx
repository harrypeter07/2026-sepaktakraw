'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/image-upload'
import type { PlayerRegistryData } from '@/lib/data-manager'

interface PlayerFormProps {
  onClose: () => void
  onSubmit: (data: PlayerFormData) => Promise<void>
  initialData?: PlayerFormData
  teams: string[]
}

export interface PlayerFormData {
  name: string
  position: string
  team: string
  jerseyNumber: string
  height?: string
  weight?: string
  photoUrl?: string
  registryData?: PlayerRegistryData | null
}

const POSITIONS = ['Tekong', 'Killer', 'Feeder']

export function PlayerForm({ onClose, onSubmit, initialData, teams }: PlayerFormProps) {
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<PlayerFormData>(
    initialData || {
      name: '',
      position: 'Tekong',
      team: teams[0] || '',
      jerseyNumber: '',
      height: '',
      weight: '',
      photoUrl: '',
    }
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving || !formData.name || !formData.position || !formData.team || !formData.jerseyNumber) return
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
            label="Player Photo"
            folder="players"
            shape="avatar"
            value={formData.photoUrl}
            onChange={(url) => setFormData({ ...formData, photoUrl: url })}
          />

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Player Name
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              required
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Position
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              >
                {POSITIONS.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Jersey Number
              <input
                type="number"
                value={formData.jerseyNumber}
                onChange={(e) => setFormData({ ...formData, jerseyNumber: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Team
            <select
              value={formData.team}
              onChange={(e) => setFormData({ ...formData, team: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              required
            >
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Height (optional)
              <input
                type="text"
                placeholder="e.g., 6&apos;2&quot;"
                value={formData.height || ''}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              />
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Weight (optional)
              <input
                type="text"
                placeholder="e.g., 82 kg"
                value={formData.weight || ''}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              />
            </label>
          </div>

          <fieldset className="border rounded-lg p-3 sm:p-4 space-y-3">
            <legend className="px-1 text-sm font-semibold">Registration information</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                ['urn', 'URN'],
                ['ndstaCode', 'NDSTA local code'],
                ['district', 'District'],
                ['division', 'Division'],
                ['gender', 'Gender'],
                ['birthYear', 'Birth year'],
              ] as const).map(([key, label]) => (
                <label key={key} className="block space-y-1 text-sm font-medium">
                  {label}
                  <input className="w-full rounded-md border bg-background px-3 py-2" value={formData.registryData?.[key] ?? ''} onChange={event => setFormData(previous => ({ ...previous, registryData: { ...previous.registryData, [key]: event.target.value } }))} />
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="bg-[#101c2e] text-white hover:bg-[#1d3553]">
              {saving ? 'Saving…' : initialData ? 'Update Player' : 'Add Player'}
            </Button>
          </div>
        </form>
    </Card>
  )
}
