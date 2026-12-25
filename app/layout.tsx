import './global.css'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { defaultOgImage, site, siteLogoPath } from './lib/site'
import { cn } from './lib/utils'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    types: {
      'application/rss+xml': '/rss',
    },
  },
  icons: {
    icon: siteLogoPath,
    shortcut: siteLogoPath,
    apple: siteLogoPath,
  },
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: 'website',
    images: [{ url: defaultOgImage() }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: [defaultOgImage()],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// Matches --color-background (oklch(18.2% 0 0)); hex form for wide UI support.
// viewportFit=cover lets the page reach the screen edge; the safe-area max()
// paddings on <body> then keep content clear of the status bar (clock left,
// battery right) and the bottom gesture bar in every browser mode.
export const viewport: Viewport = {
  themeColor: '#121212',
  viewportFit: 'cover',
}

// Self-hosted fonts from antigravity.google, downloaded from google/fonts (SIL OFL 1.1,
// see app/fonts/OFL-*.txt).
const sansFlex = localFont({
  src: './fonts/GoogleSansFlex-Variable.ttf',
  weight: '400 700',
  variable: '--font-sans-flex',
  display: 'swap',
})

const sansCode = localFont({
  src: [
    { path: './fonts/GoogleSansCode-Variable.ttf', weight: '300 800', style: 'normal' },
    { path: './fonts/GoogleSansCode-Italic-Variable.ttf', weight: '300 800', style: 'italic' },
  ],
  variable: '--font-sans-code',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang={site.language}
      className={cn(
        'bg-background font-sans text-foreground',
        sansFlex.variable,
        sansCode.variable
      )}
    >
      <body className="antialiased flex min-h-dvh max-w-xl flex-col mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))]">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-primary-foreground focus-visible:no-underline"
        >
          skip to content
        </a>
        {/* Each content page closes with <Chrome /> — the nav inside a bottom
            inset wrapper; mt-auto pins it to the bottom-left of short pages.
            rss/x/github appear on the home page only. The 404 page renders
            its own back link pinned bottom-left instead. */}
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex flex-1 flex-col"
        >
          {children}
        </main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
