import { Analytics } from '@vercel/analytics/next'
import { AnalyticsIntegrations } from '@/components/analytics-integrations'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://trustedtensor.com'),
  title: 'TrustedTensor.com for Sale | Premium AI Domain',
  description: 'TrustedTensor.com is a premium .com domain offered for acquisition. Explore this AI, machine learning, and trusted technology brand opportunity and contact the owner.',
  keywords: [
    'TrustedTensor.com for sale',
    'premium AI domain for sale',
    'artificial intelligence domain name',
    'machine learning domain for sale',
    'AI startup domain name',
    'trusted AI domain',
    'premium technology domain',
    'AI company branding',
    'enterprise AI domain name',
    'buy a premium artificial intelligence domain',
    'best domain names for AI startups',
    'domain names for machine learning companies',
    'brandable domains for artificial intelligence businesses',
    'premium .com domains for technology companies',
    'find a domain name for an AI company',
    'AI infrastructure company domain name',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
  openGraph: {
    title: 'TrustedTensor.com — Trust Starts With Intelligence',
    description: 'A premium digital identity for companies building the next generation of trusted artificial intelligence.',
    url: 'https://trustedtensor.com/',
    siteName: 'TrustedTensor.com',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'TrustedTensor.com for Sale | Premium AI Domain',
    description: 'A premium .com domain offered for acquisition in AI, machine learning, and trusted technology branding.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07111f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <AnalyticsIntegrations />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
