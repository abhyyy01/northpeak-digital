import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const siteUrl = 'https://northpeak-digital.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NorthPeak Digital — Scale Through Better Digital Experiences',
    template: '%s | NorthPeak Digital',
  },
  description:
    'NorthPeak Digital is a premium digital agency helping startups and businesses grow with high-performing websites, branding and growth strategy.',
  keywords: [
    'digital agency',
    'web development',
    'UI/UX design',
    'branding',
    'SEO',
    'digital marketing',
  ],
  authors: [{ name: 'NorthPeak Digital' }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'NorthPeak Digital — Scale Through Better Digital Experiences',
    description:
      'Premium websites, branding and growth for ambitious startups and businesses.',
    siteName: 'NorthPeak Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NorthPeak Digital',
    description:
      'Premium websites, branding and growth for ambitious startups and businesses.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  generator: 'v0.app',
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
