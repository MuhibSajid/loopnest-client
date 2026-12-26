import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'
import { ThemeProvider } from 'next-themes'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'LoopNest — Collect. Sort. Reloop.',
    template: '%s · LoopNest',
  },
  description:
    'LoopNest makes waste collection and recycling effortless. Request a pickup, track every step, and see exactly how much of your waste gets a second life.',
  applicationName: 'LoopNest',
  icons: {
    icon: [{ url: '/images/loopnest-icon-512.png', type: 'image/png', sizes: '512x512' }],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'LoopNest — Collect. Sort. Reloop.',
    description:
      'Doorstep waste collection, transparent per-kg pricing, and a recycling receipt for every pickup.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F1E7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning lang="en" className={`${bricolage.variable} ${inter.variable} bg-background`}>
      <body className="min-h-dvh antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
