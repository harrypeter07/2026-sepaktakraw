'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/image-upload'

interface TeamFormProps {
  onClose: () => void
  onSubmit: (data: TeamFormData) => Promise<void>
  initialData?: TeamFormData
}

export interface TeamFormData {
  name: string
  location: string
  coach: string
  playerCount: string
  established: string
  logoUrl?: string
}

export function TeamForm({ onClose, onSubmit, initialData }: TeamFormProps) {
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<TeamFormData>(
    initialData || {
      name: '',
      location: '',
      coach: '',
      playerCount: '0',
      established: new Date().getFullYear().toString(),
      logoUrl: '',
    }
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving || !(formData.name && formData.location && formData.coach)) return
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
            label="Team Logo"
            folder="teams"
            shape="avatar"
            value={formData.logoUrl}
            onChange={(url) => setFormData({ ...formData, logoUrl: url })}
          />

          <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Team Name
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
              required
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Location
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Coach Name
              <input
                type="text"
                value={formData.coach}
                onChange={(e) => setFormData({ ...formData, coach: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Registered players (calculated)
              <input
                type="number"
                value={formData.playerCount}
                readOnly aria-readonly="true"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
            <label className="block space-y-1.5 text-sm font-semibold text-slate-700">Established Year
              <input
                type="number"
                value={formData.established}
                onChange={(e) => setFormData({ ...formData, established: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-[#946126] focus:ring-2 focus:ring-[#946126]/25 sm:text-sm"
                required
              />
            </label>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="bg-[#101c2e] text-white hover:bg-[#1d3553]">
              {saving ? 'Saving…' : initialData ? 'Update Team' : 'Create Team'}
            </Button>
          </div>
        </form>
    </Card>
  )
}
