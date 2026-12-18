import 'server-only'
import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import { FEATURE_FLAGS } from './feature-flags'
import { STATIC_SETTINGS, mergeSiteSettings } from './site-settings-data'

export const getPublicSiteSettings = cache(async () => {
  if (!FEATURE_FLAGS.USE_SUPABASE) return STATIC_SETTINGS
  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
  const { data, error } = await client.from('site_settings').select('key,value')
  if (error) {
    console.error('Failed to load site settings:', error.message)
    return STATIC_SETTINGS
  }
  return mergeSiteSettings(data ?? [])
})
