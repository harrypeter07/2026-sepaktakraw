import 'server-only'
import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import { FEATURE_FLAGS } from './feature-flags'
import oldRecords from './msta-records.json'
import oldDistricts from './districts.json'
import { mapDistrict, type DistrictAssociationRow } from './district-directory'
import oldParticipation from './participation-records.json'
import { mapPodiums, mapParticipation, type PodiumRow, type ParticipationRow, type ParticipationHistory } from './championship-records'

function publicClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
}

export const getPodiumResults = cache(async () => {
  if (!FEATURE_FLAGS.USE_SUPABASE) return oldRecords.podiumRecords
  const { data, error } = await publicClient().from('district_podium_results').select('*')
    .order('season', { ascending: false }).order('event').order('category').order('placement').order('district')
  if (error) throw error
  return mapPodiums(data as PodiumRow[])
})

export const getParticipationHistory = cache(async (): Promise<ParticipationHistory> => {
  if (!FEATURE_FLAGS.USE_SUPABASE) return oldParticipation as ParticipationHistory
  const { data, error } = await publicClient().from('district_participation_records').select('*')
    .order('season').order('district')
  if (error) throw error
  return mapParticipation(data as ParticipationRow[])
})

export const getDistrictAssociations = cache(async () => {
  if (!FEATURE_FLAGS.USE_SUPABASE) return oldDistricts
  const { data, error } = await publicClient().from('district_associations').select('*').order('district')
  if (error) throw error
  return (data as DistrictAssociationRow[]).map(mapDistrict)
})
