export interface DistrictAssociation {
  id: string
  district: string
  name: string
  region: string
  logo: string
  email: string
  president: string
  secretary: string
  treasurer: string
  status: string
  listedInAffiliationRegister: boolean
}

export interface DistrictAssociationRow extends Omit<DistrictAssociation, 'status' | 'listedInAffiliationRegister'> {
  legacy_status: string
  listed_in_affiliation_register: boolean
}

export function mapDistrict(row: DistrictAssociationRow): DistrictAssociation {
  const { legacy_status, listed_in_affiliation_register, ...fields } = row
  return { ...fields, status: legacy_status, listedInAffiliationRegister: listed_in_affiliation_register }
}

export function findDistrictByName(districts: DistrictAssociation[], name: string) {
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z]/g, '')
  const target = normalize(name)
  return districts.find(district => normalize(district.district) === target ||
    (target === 'aurangabad' && district.id === 'chhatrapati-sambhajinagar'))
}
