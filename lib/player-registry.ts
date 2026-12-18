import type { Player } from './data-manager'
import { FEATURE_FLAGS } from './feature-flags'
import records from './registered-players.json'

const byUrn = new Map<string, typeof records>()
const normalize = (value: string) => value.trim().toLowerCase()

for (const record of records) {
  if (!record.urn) continue
  const key = normalize(record.urn)
  const matching = byUrn.get(key) ?? []
  matching.push(record)
  byUrn.set(key, matching)
}

export function getPlayerRegistry(players: Player[]) {
  if (!FEATURE_FLAGS.USE_SUPABASE) return records.map((record, index) => ({ ...record, id: String(index), ndstaCode: '' }))

  return players.flatMap(player => {
    if (player.registryData) {
      const { urn = '', ndstaCode = '', district = '', gender = '', division = '', birthYear = '' } = player.registryData
      if (!urn && !ndstaCode) return []
      return [{
        id: player.id,
        name: player.name,
        position: player.position,
        jerseyNumber: player.jerseyNumber ? String(player.jerseyNumber) : '',
        urn,
        ndstaCode,
        district,
        gender,
        division,
        birthYear,
      }]
    }
    const urn = player.bio?.match(/URN:\s*(.+?)\.\s*Competes/i)?.[1]?.trim()
    if (!urn || urn === 'MSTA-REGISTERED') return []
    const matches = byUrn.get(normalize(urn)) ?? []
    const named = matches.filter(record => normalize(record.name) === normalize(player.name))
    const candidates = matches.length === 1 ? matches : named
    // A duplicated registration number may belong to multiple roster entries.
    // Only carry over old metadata when the possible entries agree.
    const agreed = (field: 'gender' | 'division' | 'birthYear' | 'district') => {
      const values = [...new Set(candidates.map(record => record[field]))]
      return values.length === 1 ? values[0] : ''
    }
    const district = player.bio?.match(/representing\s+(.+?)\.\s*URN:/i)?.[1] || agreed('district')
    return [{
      id: player.id,
      name: player.name,
      position: player.position,
      jerseyNumber: player.jerseyNumber ? String(player.jerseyNumber) : '',
      urn,
      ndstaCode: '',
      district,
      gender: agreed('gender'),
      division: agreed('division'),
      birthYear: agreed('birthYear'),
    }]
  }).sort((a, b) => a.name.localeCompare(b.name))
}
