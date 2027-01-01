import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins, Geist_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { event } from '@/lib/site'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(event.url),
  title: {
    default: 'Kaduna Tech Summit 2027 — 25 September 2027, Kaduna, Nigeria',
    template: '%s | Kaduna Tech Summit 2027',
  },
  description:
    "Kaduna Tech Summit 2027 brings together innovators, founders, investors, industry leaders and policymakers on 25 September 2027 in Kaduna, Nigeria, to shape Nigeria's digital future.",
  keywords: [
    'Kaduna Tech Summit',
    'KTS2027',
    'Nigeria tech conference',
    'Northern Nigeria technology',
    'Kaduna startups',
    'African tech summit',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Kaduna Tech Summit',
    title: 'Kaduna Tech Summit 2027',
    description: 'Connecting Talent, Technology and Opportunity. Saturday, 25 September 2027 · Kaduna, Nigeria.',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kaduna Tech Summit 2027',
    description: 'Connecting Talent, Technology and Opportunity. 25 September 2027 · Kaduna, Nigeria.',
  },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#00018C',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-NG" className={`${poppins.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-highlight focus:px-4 focus:py-2 focus:text-highlight-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
