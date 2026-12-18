export interface PodiumRow {
  id: string
  season: string
  event: string
  category: string
  district: string
  placement: number
  rank_note: string
}

export interface ParticipationRow {
  id: string
  district: string
  season: string
  senior_men: number
  senior_women: number
  junior_boys: number
  junior_girls: number
  sub_junior_boys: number
  sub_junior_girls: number
}

export interface PodiumRecord {
  year: string
  event: string
  category: string
  district: string
  rank: string
  medal: string
}

export interface DistrictTally {
  district: string
  gold: number
  silver: number
  bronze: number
  total: number
}

export interface ParticipationCounts {
  seniorMen: number
  seniorWomen: number
  juniorBoys: number
  juniorGirls: number
  subJuniorBoys: number
  subJuniorGirls: number
}

export interface ParticipationHistory {
  seasons: string[]
  seasonSummaries: Record<string, ParticipationCounts & { grandTotal: number }>
  districts: { district: string; history: Record<string, ParticipationCounts & { total: number }>; allTimeAthletes: number }[]
}

const rankLabels = ['', 'I', 'II', 'III']
const medals = ['', 'Gold', 'Silver', 'Bronze']

export function mapPodiums(rows: PodiumRow[]): PodiumRecord[] {
  return rows.map(row => ({
    year: row.season,
    event: row.event,
    category: row.category,
    district: row.district,
    rank: rankLabels[row.placement] + row.rank_note,
    medal: medals[row.placement],
  }))
}

export function calculateTallies(records: PodiumRecord[]): DistrictTally[] {
  const byDistrict = new Map<string, DistrictTally>()
  for (const record of records) {
    const tally = byDistrict.get(record.district) ?? { district: record.district, gold: 0, silver: 0, bronze: 0, total: 0 }
    if (record.medal === 'Gold') tally.gold++
    else if (record.medal === 'Silver') tally.silver++
    else if (record.medal === 'Bronze') tally.bronze++
    tally.total++
    byDistrict.set(record.district, tally)
  }
  return [...byDistrict.values()].sort((a, b) => b.gold - a.gold || b.silver - a.silver || b.bronze - a.bronze || a.district.localeCompare(b.district))
}

function emptyCounts(): ParticipationCounts {
  return { seniorMen: 0, seniorWomen: 0, juniorBoys: 0, juniorGirls: 0, subJuniorBoys: 0, subJuniorGirls: 0 }
}

export function mapParticipation(rows: ParticipationRow[]): ParticipationHistory {
  const seasons = [...new Set(rows.map(row => row.season))].sort()
  const summaries: ParticipationHistory['seasonSummaries'] = Object.fromEntries(seasons.map(season => [season, { ...emptyCounts(), grandTotal: 0 }]))
  const districts = new Map<string, ParticipationHistory['districts'][number]>()
  for (const row of rows) {
    const district = districts.get(row.district) ?? {
      district: row.district,
      history: Object.fromEntries(seasons.map(season => [season, { ...emptyCounts(), total: 0 }])),
      allTimeAthletes: 0,
    }
    const counts: ParticipationCounts = {
      seniorMen: row.senior_men, seniorWomen: row.senior_women,
      juniorBoys: row.junior_boys, juniorGirls: row.junior_girls,
      subJuniorBoys: row.sub_junior_boys, subJuniorGirls: row.sub_junior_girls,
    }
    const total = Object.values(counts).reduce((sum, value) => sum + value, 0)
    district.history[row.season] = { ...counts, total }
    district.allTimeAthletes += total
    for (const key of Object.keys(counts) as (keyof ParticipationCounts)[]) summaries[row.season][key] += counts[key]
    summaries[row.season].grandTotal += total
    districts.set(row.district, district)
  }
  return { seasons, seasonSummaries: summaries, districts: [...districts.values()].sort((a, b) => b.allTimeAthletes - a.allTimeAthletes || a.district.localeCompare(b.district)) }
}
