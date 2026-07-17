import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'
import CosmicBadge from '@/components/CosmicBadge'
import { RegionProvider } from '@/components/RegionProvider'
import { CompareProvider } from '@/components/CompareProvider'
import { getSiteSettings, getRegions } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'R-Rentals EU — Equipment Rental',
  description: 'Multi-regional equipment rental for pumps, tanks, drainage, filtration and safety equipment across Europe.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const regions = await getRegions()
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚙️</text></svg>" />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a59b7e3bac0261361d6580d"></script>
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <RegionProvider regions={regions}>
          <CompareProvider>
            <Header settings={settings} regions={regions} />
            <main className="flex-1">{children}</main>
            <Footer settings={settings} />
            <CookieConsent />
          </CompareProvider>
        </RegionProvider>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}