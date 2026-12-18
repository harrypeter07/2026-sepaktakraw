'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/image-upload'
import { supabase } from '@/lib/supabase'
import type { DistrictAssociationRow } from '@/lib/district-directory'

const fields = [
  ['district', 'District'], ['name', 'Association name'], ['region', 'Region'],
  ['email', 'Contact email'], ['president', 'President'], ['secretary', 'Secretary'],
  ['treasurer', 'Treasurer'],
] as const

export default function DistrictDirectoryAdminPage() {
  const router = useRouter()
  const [rows, setRows] = useState<DistrictAssociationRow[]>([])
  const [draft, setDraft] = useState<DistrictAssociationRow | null>(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.from('district_associations').select('*').order('district').then(({ data, error: loadError }) => {
      if (loadError) setError(loadError.message)
      else setRows((data ?? []) as DistrictAssociationRow[])
      setLoading(false)
    })
  }, [])

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!draft || saving) return
    setSaving(true)
    setError('')
    setMessage('')
    try {
      const { id, ...values } = draft
      const { data, error: saveError } = await supabase.from('district_associations')
        .update({ ...values, updated_at: new Date().toISOString() }).eq('id', id).select().single()
      if (saveError) throw saveError
      setRows(previous => previous.map(row => row.id === id ? data as DistrictAssociationRow : row))
      setDraft(null)
      setMessage('District profile saved.')
      router.refresh()
    } catch (err) {
      setError(typeof err === 'object' && err !== null && 'message' in err ? String(err.message) : 'Unable to save profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
      <header className="shrink-0 border-b bg-white px-4 py-4 sm:px-6">
        <h1 className="text-lg sm:text-xl font-bold text-slate-800">District Directory</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4">
        {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-700">{message}</p>}
        <input value={search} onChange={event => setSearch(event.target.value)} aria-label="Search district profiles" placeholder="Search district or association" className="w-full max-w-md rounded-md border bg-white px-3 py-2 text-sm" />
        {draft && <form onSubmit={save} className="rounded-xl border bg-white p-4 sm:p-6 space-y-4">
          <h2 className="text-base font-bold">Edit {draft.district}</h2>
          <ImageUpload value={draft.logo} onChange={url => setDraft({ ...draft, logo: url })} folder="districts" label="District logo" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fields.map(([key, label]) => <label key={key} className="block space-y-1 text-sm font-medium">{label}
              <input required={key === 'district' || key === 'name'} type={key === 'email' ? 'email' : 'text'} value={draft[key]} className="w-full rounded-md border px-3 py-2" onChange={event => setDraft({ ...draft, [key]: event.target.value })} />
            </label>)}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.listed_in_affiliation_register} onChange={event => setDraft({ ...draft, listed_in_affiliation_register: event.target.checked })} />
            Listed in the affiliation register
          </label>
          <div className="flex gap-2"><Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save profile'}</Button><Button type="button" variant="outline" disabled={saving} onClick={() => setDraft(null)}>Cancel</Button></div>
        </form>}
        {loading ? <p role="status">Loading district records…</p> : <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-sm whitespace-nowrap text-left">
            <thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">District</th><th className="p-3">Association</th><th className="p-3">Affiliation register</th><th className="p-3">Contact</th><th className="p-3">Action</th></tr></thead>
            <tbody className="divide-y">
              {rows.filter(row => (row.name + ' ' + row.district).toLowerCase().includes(search.trim().toLowerCase())).map(row => <tr key={row.id}>
                <td className="p-3 font-medium">{row.district}</td><td className="p-3">{row.name}</td><td className="p-3">{row.listed_in_affiliation_register ? 'Listed' : 'Existing profile'}</td><td className="p-3">{row.email || 'Not supplied'}</td><td className="p-3"><Button size="sm" variant="outline" disabled={saving} onClick={() => { setDraft(row); setError(''); setMessage('') }}>Edit</Button></td>
              </tr>)}
            </tbody>
          </table>
        </div>}
      </main>
    </div>
  )
}
