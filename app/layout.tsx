import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/lib/auth-context'
import { SiteSettingsProvider } from '@/lib/site-settings'
import { getPublicSiteSettings } from '@/lib/site-settings-server'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#1d4ed8',
  width: 'device-width',
  initialScale: 1,
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mahasepaktakraw.com').replace(/\/$/, '')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Maharashtra Sepak Takraw Association (MSTA) | Official Portal',
    template: '%s | Maharashtra Sepak Takraw Association (MSTA)',
  },
  description:
    'Official website of the Maharashtra Sepak Takraw Association (MSTA). Reg. No. MAHARASHTRA/910/98 (Nagpur). Affiliated with Sepaktakraw Federation of India (STFI) & recognized by Maharashtra Olympic Association. Discover teams, verified URN athletes, state tournaments, and district units.',
  keywords: [
    'Sepak Takraw',
    'Maharashtra Sepak Takraw Association',
    'MSTA',
    'Sepaktakraw Maharashtra',
    'Kick Volleyball India',
    'Sepak Takraw Federation of India',
    'STFI',
    'MSTA Tournaments',
    'MSTA Teams',
    'MSTA Players',
    'Maharashtra Sports Association',
    'Nagpur Sepaktakraw',
    'Asian Games Sepaktakraw',
  ],
  authors: [{ name: 'Maharashtra Sepak Takraw Association' }],
  creator: 'Maharashtra Sepak Takraw Association',
  publisher: 'Maharashtra Sepak Takraw Association',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Maharashtra Sepak Takraw Association',
    title: 'Maharashtra Sepak Takraw Association (MSTA) | Official Portal',
    description:
      'Apex governing body for Sepaktakraw in Maharashtra. Verified tournaments, state squad roster, medal tallies, and district association profiles.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Maharashtra Sepak Takraw Association',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maharashtra Sepak Takraw Association (MSTA)',
    description:
      'Official portal of the Maharashtra Sepak Takraw Association. Tournaments, athlete registry, and district medal standings.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/msta-logo.png',
    shortcut: '/msta-logo.png',
    apple: '/msta-logo.png',
  },
}

export const revalidate = 60

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await getPublicSiteSettings()
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background scroll-smooth`}>
      <head>
        {/* Preconnect to CDN & Database for instant connection handshakes */}
        <link rel="preconnect" href="https://ik.imagekit.io" crossOrigin="anonymous" />
        <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://ik.imagekit.io" />
        <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />

        {/* Global SportsOrganization & Navigation JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'SportsOrganization',
                  '@id': `${siteUrl}/#organization`,
                  name: 'Maharashtra Sepak Takraw Association',
                  alternateName: 'MSTA',
                  url: siteUrl,
                  logo: `${siteUrl}/msta-logo.png`,
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: '152-Firefox, Kamdar Bhavan, Pt. Malviya Road, Sitabuldi',
                    addressLocality: 'Nagpur',
                    postalCode: '440012',
                    addressRegion: 'Maharashtra',
                    addressCountry: 'IN',
                  },
                  telephone: settings['site.footer_contact_phone']?.text,
                  email: settings['site.footer_contact_email']?.text,
                  memberOf: [
                    {
                      '@type': 'SportsOrganization',
                      name: 'Sepaktakraw Federation of India',
                      alternateName: 'STFI',
                      url: 'https://sepaktakrawindia.com',
                    },
                    {
                      '@type': 'SportsOrganization',
                      name: 'Maharashtra Olympic Association',
                      alternateName: 'MOA',
                    },
                  ],
                },
                {
                  '@type': 'SiteNavigationElement',
                  '@id': `${siteUrl}/#navigation`,
                  name: [
                    'About Us',
                    'Tournaments',
                    'Teams',
                    'Players',
                    'Districts',
                    'News & Updates',
                    'Contact Us',
                  ],
                  url: [
                    `${siteUrl}/about`,
                    `${siteUrl}/tournaments`,
                    `${siteUrl}/teams`,
                    `${siteUrl}/players`,
                    `${siteUrl}/districts`,
                    `${siteUrl}/news`,
                    `${siteUrl}/contact`,
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${geistSans.className} font-sans antialiased text-foreground selection:bg-blue-600 selection:text-white`}>
        <AuthProvider>
          <SiteSettingsProvider settings={settings}>
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </SiteSettingsProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
