'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/image-upload'
import { SETTING_DESCRIPTORS, SettingsManager, type SiteSettings, type SettingDescriptor } from '@/lib/site-settings'

const editableSettings = SETTING_DESCRIPTORS.filter(setting => setting.key !== 'site.custom_form_schema')
const pages = [...new Set(editableSettings.map(setting => setting.page))]

function ContentField({ descriptor, value, onChange, onSave, saving }: {
  descriptor: SettingDescriptor
  value: SiteSettings[string]
  onChange: (value: SiteSettings[string]) => void
  onSave: () => void
  saving: boolean
}) {
  return (
    <form className="min-w-0 rounded-xl border bg-white p-4 sm:p-5 space-y-3" onSubmit={event => { event.preventDefault(); onSave() }}>
      <label className="block text-sm font-semibold text-slate-800" htmlFor={descriptor.key}>{descriptor.label}</label>
      {descriptor.type === 'image' ? (
        <>
          <ImageUpload label="" shape={descriptor.shape} folder="site" value={value.url} onChange={url => onChange({ ...value, url })} />
          <input id={descriptor.key} className="w-full rounded-md border px-3 py-2 text-sm" value={value.url ?? ''} onChange={event => onChange({ ...value, url: event.target.value })} placeholder="Image URL or public path" />
          <input aria-label="Image alt text" className="w-full rounded-md border px-3 py-2 text-sm" value={value.alt ?? ''} onChange={event => onChange({ ...value, alt: event.target.value })} placeholder="Alt text" />
        </>
      ) : descriptor.options ? (
        <select id={descriptor.key} className="w-full rounded-md border px-3 py-2 text-sm" value={value.text ?? ''} onChange={event => onChange({ ...value, text: event.target.value })}>
          {descriptor.options.map(option => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <textarea id={descriptor.key} rows={3} className="w-full resize-y rounded-md border px-3 py-2 text-sm" value={value.text ?? ''} onChange={event => onChange({ ...value, text: event.target.value })} />
      )}
      <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save setting'}</Button>
    </form>
  )
}

export default function SiteContentSettingsPage() {
  const router = useRouter()
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [page, setPage] = useState('global')
  const [saving, setSaving] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    SettingsManager.getAll().then(setSettings).catch(err => setError(err.message || 'Unable to load site content.'))
  }, [])

  async function save(key: string) {
    if (!settings || saving) return
    setSaving(key)
    setError('')
    setMessage('')
    try {
      await SettingsManager.set(key, settings[key])
      setMessage('Setting saved.')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save setting.')
    } finally {
      setSaving(null)
    }
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <header className="border-b bg-white px-4 py-4 sm:px-6 shrink-0">
        <h1 className="font-bold text-slate-800 text-lg sm:text-xl">Site Content</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {pages.map(item => <Button key={item} variant={page === item ? 'default' : 'outline'} size="sm" onClick={() => setPage(item)} className="capitalize">{item}</Button>)}
        </div>
        {error && <p role="alert" className="rounded-md bg-red-50 text-red-700 p-3 text-sm">{error}</p>}
        {message && <p role="status" className="rounded-md bg-green-50 text-green-700 p-3 text-sm">{message}</p>}
        {!settings && !error && <p role="status">Loading site content…</p>}
        {settings && <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {editableSettings.filter(descriptor => descriptor.page === page).map(descriptor => (
            <ContentField key={descriptor.key} descriptor={descriptor} value={settings[descriptor.key] ?? descriptor.default} onChange={value => setSettings(previous => previous ? { ...previous, [descriptor.key]: value } : previous)} onSave={() => save(descriptor.key)} saving={saving === descriptor.key} />
          ))}
        </div>}
      </main>
    </div>
  )
}
