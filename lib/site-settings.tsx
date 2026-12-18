'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { supabase } from './supabase'
import { FEATURE_FLAGS } from './feature-flags'
import { getCdnUrl } from './cdn-image'
import { STATIC_SETTINGS, SETTING_DESCRIPTORS, mergeSiteSettings, type SiteSettings, type SettingValue } from './site-settings-data'

export * from './site-settings-data'

const SettingsContext = createContext<SiteSettings>(STATIC_SETTINGS)

export function SiteSettingsProvider({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}

export const SettingsManager = {
  async getAll(): Promise<SiteSettings> {
    if (!FEATURE_FLAGS.USE_SUPABASE) return STATIC_SETTINGS
    const { data, error } = await supabase.from('site_settings').select('key,value')
    if (error) throw error
    return mergeSiteSettings(data ?? [])
  },

  async get(key: string): Promise<SettingValue> {
    return (await this.getAll())[key] ?? {}
  },

  async set(key: string, value: SettingValue): Promise<void> {
    const descriptor = SETTING_DESCRIPTORS.find(setting => setting.key === key)
    if (!descriptor) throw new Error('Unknown site setting')
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) throw new Error('Sign in to save site settings')
    const { error } = await supabase.from('site_settings').upsert({
      key,
      value,
      type: descriptor.type,
      label: descriptor.label,
      page: descriptor.page,
      updated_at: new Date().toISOString(),
      updated_by: user.id,
    }, { onConflict: 'key' })
    if (error) throw error
  },
}

export function useSiteSettings() {
  const settings = useContext(SettingsContext)
  const img = (key: string, fallback = '') => {
    const raw = settings[key]?.url || fallback
    return raw ? getCdnUrl(raw) : ''
  }
  const alt = (key: string, fallback = '') => settings[key]?.alt || fallback
  const txt = (key: string, fallback = '') => settings[key]?.text || fallback
  return { settings, isLoaded: true, img, alt, txt }
}
