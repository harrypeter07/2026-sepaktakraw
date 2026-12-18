'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import type { PodiumRow, ParticipationRow } from '@/lib/championship-records'

type Mode = 'podium' | 'participation'
type RecordRow = PodiumRow | ParticipationRow
type Draft = { id?: string; [key: string]: string | number | undefined }

const countFields = [
  ['senior_men', 'Senior men'], ['senior_women', 'Senior women'],
  ['junior_boys', 'Junior boys'], ['junior_girls', 'Junior girls'],
  ['sub_junior_boys', 'Sub-junior boys'], ['sub_junior_girls', 'Sub-junior girls'],
] as const

const tableNames = {
  podium: 'district_podium_results',
  participation: 'district_participation_records',
} as const

function asDraft(row: RecordRow): Draft {
  if ('placement' in row) {
    return { id: row.id, season: row.season, district: row.district, event: row.event, category: row.category, placement: row.placement, rank_note: row.rank_note }
  }
  return { id: row.id, season: row.season, district: row.district, ...Object.fromEntries(countFields.map(([key]) => [key, row[key]])) }
}

export default function ChampionshipRecordsPage() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('podium')
  const [rows, setRows] = useState<RecordRow[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [season, setSeason] = useState('all')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [visible, setVisible] = useState(30)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setDraft(null)
    setRows([])
    supabase.from(tableNames[mode]).select('*').order('season', { ascending: false }).order('district')
      .then(({ data, error: loadError }) => {
        if (!active) return
        if (loadError) setError(loadError.message)
        else setRows((data ?? []) as RecordRow[])
        setLoading(false)
      })
    return () => { active = false }
  }, [mode])

  const seasons = [...new Set(rows.map(row => row.season))]
  const filtered = rows.filter(row => {
    const text = 'placement' in row ? [row.district, row.event, row.category].join(' ') : row.district
    return (season === 'all' || row.season === season) && text.toLowerCase().includes(query.trim().toLowerCase())
  })

  function selectMode(next: Mode) {
    if (saving) return
    setMode(next)
    setQuery('')
    setSeason('all')
    setVisible(30)
    setNotice('')
  }

  function createDraft() {
    setError('')
    setNotice('')
    const base = { season: seasons[0] || '', district: '' }
    setDraft(mode === 'podium'
      ? { ...base, event: '', category: '', placement: 1, rank_note: '' }
      : { ...base, ...Object.fromEntries(countFields.map(([key]) => [key, 0])) })
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (!draft || saving) return
    setSaving(true)
    setError('')
    setNotice('')
    const { id, ...values } = draft
    try {
      const table = supabase.from(tableNames[mode])
      const result = id ? await table.update({ ...values, updated_at: new Date().toISOString() }).eq('id', id).select().single()
        : await table.insert(values).select().single()
      if (result.error) throw result.error
      setRows(previous => id ? previous.map(row => row.id === id ? result.data as RecordRow : row) : [result.data as RecordRow, ...previous])
      setDraft(null)
      setNotice('Record saved.')
      router.refresh()
    } catch (err) {
      setError(typeof err === 'object' && err !== null && 'message' in err ? String(err.message) : 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  function field(key: string, label: string, numeric = false, required = true) {
    return (
      <label className="block space-y-1 text-sm font-medium" key={key}>
        {label}
        <input required={required} type={numeric ? 'number' : 'text'} min={numeric ? 0 : undefined} step={numeric ? 1 : undefined}
          className="w-full rounded-md border bg-white px-3 py-2" value={draft?.[key] ?? ''}
          onChange={event => setDraft(previous => previous ? { ...previous, [key]: numeric ? Number(event.target.value) : event.target.value } : previous)} />
      </label>
    )
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <header className="border-b bg-white px-4 py-4 sm:px-6 shrink-0">
        <h1 className="text-lg sm:text-xl font-bold text-slate-800">Championship Records</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button variant={mode === 'podium' ? 'default' : 'outline'} onClick={() => selectMode('podium')}>Podium results</Button>
          <Button variant={mode === 'participation' ? 'default' : 'outline'} onClick={() => selectMode('participation')}>Participation</Button>
        </div>
        {error && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {notice && <p role="status" className="rounded bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
        <div className="flex flex-wrap gap-3 items-center">
          <input aria-label="Search records" placeholder="Search district, event or category" className="min-w-0 flex-1 rounded-md border bg-white px-3 py-2 text-sm" value={query} onChange={event => { setQuery(event.target.value); setVisible(30) }} />
          <select aria-label="Season" className="rounded-md border bg-white px-3 py-2 text-sm" value={season} onChange={event => { setSeason(event.target.value); setVisible(30) }}>
            <option value="all">All seasons</option>
            {seasons.map(value => <option key={value}>{value}</option>)}
          </select>
          <Button disabled={loading || saving} onClick={createDraft}>Add record</Button>
        </div>
        {draft && (
          <form onSubmit={save} className="rounded-xl border bg-white p-4 sm:p-6 space-y-4">
            <h2 className="font-bold">{draft.id ? 'Edit record' : 'New record'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {field('season', 'Season (YYYY-YY)')}
              {field('district', 'District')}
              {mode === 'podium' ? (
                <>
                  {field('event', 'Event')}{field('category', 'Category')}
                  <label className="block space-y-1 text-sm font-medium">Placement
                    <select className="w-full rounded-md border bg-white px-3 py-2" value={draft.placement} onChange={event => setDraft({ ...draft, placement: Number(event.target.value) })}>
                      <option value={1}>Gold</option><option value={2}>Silver</option><option value={3}>Bronze</option>
                    </select>
                  </label>
                  {field('rank_note', 'Rank annotation', false, false)}
                </>
              ) : countFields.map(([key, label]) => field(key, label, true))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save record'}</Button>
              <Button type="button" variant="outline" disabled={saving} onClick={() => setDraft(null)}>Cancel</Button>
            </div>
          </form>
        )}
        <p className="text-sm text-slate-600">{loading ? 'Loading records…' : filtered.length + ' records'}</p>
        {!loading && (
          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full whitespace-nowrap text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Season</th><th className="p-3">District</th>
                  {mode === 'podium' ? <><th className="p-3">Event</th><th className="p-3">Category</th><th className="p-3">Placement</th></> : countFields.map(([key, label]) => <th className="p-3" key={key}>{label}</th>)}
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.slice(0, visible).map(row => (
                  <tr key={row.id}>
                    <td className="p-3">{row.season}</td><td className="p-3 font-medium">{row.district}</td>
                    {'placement' in row ? <><td className="p-3">{row.event}</td><td className="p-3">{row.category}</td><td className="p-3">{['', 'Gold', 'Silver', 'Bronze'][row.placement]}{row.rank_note}</td></> : countFields.map(([key]) => <td key={key} className="p-3">{row[key]}</td>)}
                    <td className="p-3"><Button size="sm" variant="outline" disabled={saving} onClick={() => { setDraft(asDraft(row)); setNotice(''); setError('') }}>Edit</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > visible && <Button variant="outline" onClick={() => setVisible(count => count + 30)}>Show more records</Button>}
      </main>
    </div>
  )
}
