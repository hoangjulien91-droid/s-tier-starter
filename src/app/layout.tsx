import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { ScrollObserver } from '@/components/layout/ScrollObserver'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ViewTransitions } from 'next-view-transitions'
import { Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'),
  title: {
    default: 'Your App Name',
    template: '%s | Your App Name',
  },
  description: 'Your app description for SEO.',
  openGraph: {
    title: 'Your App Name',
    description: 'Your app description.',
    url: 'https://your-domain.com',
    siteName: 'Your App Name',
    locale: 'en_US',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ViewTransitions>
      <html lang='en' suppressHydrationWarning>
        <head>
          <meta charSet='utf-8' />
          <link rel='preconnect' href='https://fonts.googleapis.com' />
          <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        </head>
        <body className={`${inter.variable} antialiased font-sans`}>
          {/* Skip to Main Content - WCAG AA+ Accessiblity */}
          <a
            href='#main-content'
            className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-block focus:bg-primary focus:text-primary-foreground focus:px-6 focus:py-4 focus:rounded-lg focus:shadow-2xl focus:font-bold'
          >
            Skip to main content
          </a>

          <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
            {/* Global Background Grid */}
            <div className='fixed inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none' />

            {/* S-TIER: ScrollObserver for CSS animations */}
            <ScrollObserver />

            <MotionProvider>
              <main id='main-content' className='min-h-screen'>
                {children}
              </main>
            </MotionProvider>

            <Analytics />
            <SpeedInsights />
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  )
}
