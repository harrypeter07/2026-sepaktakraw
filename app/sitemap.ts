import { MetadataRoute } from 'next'
import { getDistrictAssociations } from '@/lib/championship-records-server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mahasepaktakraw.com'

  const staticRoutes = [
    '',
    '/about',
    '/tournaments',
    '/teams',
    '/players',
    '/districts',
    '/news',
    '/contact',
    '/privacy',
    '/terms',
  ]

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const districtEntries = (await getDistrictAssociations()).map((d) => ({
    url: `${baseUrl}/districts/${d.id}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...staticEntries, ...districtEntries]
}
