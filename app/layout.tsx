import './global.css'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import {
  pageSocialMetadata,
  parseSitePath,
  rssAlternate,
  site,
  siteLogoPath,
} from 'app/lib/site'
import { cn } from 'app/lib/utils'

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
  alternates: rssAlternate,
  icons: {
    icon: siteLogoPath,
    shortcut: siteLogoPath,
    apple: siteLogoPath,
  },
  ...pageSocialMetadata({
    kind: 'website',
    title: site.name,
    description: site.description,
    path: parseSitePath('/'),
  }),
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

// themeColor uses the hex form of --color-background, oklch(18.2% 0 0),
// because more browsers accept hex.
// viewportFit=cover lets the page reach the screen edge. The safe-area
// max() paddings on body keep content clear of the status bar and the
// bottom gesture bar.
export const viewport: Viewport = {
  themeColor: '#121212',
  viewportFit: 'cover',
}

// Fonts are self-hosted. They come from antigravity.google and were
// downloaded from google/fonts under SIL OFL 1.1. See app/fonts/OFL-*.txt.
const sansFlex = localFont({
  src: './fonts/GoogleSansFlex-Variable.ttf',
  weight: '400 700',
  variable: '--font-sans-flex',
  display: 'swap',
})

const sansCode = localFont({
  src: [
    {
      path: './fonts/GoogleSansCode-Variable.ttf',
      weight: '300 800',
      style: 'normal',
    },
    {
      path: './fonts/GoogleSansCode-Italic-Variable.ttf',
      weight: '300 800',
      style: 'italic',
    },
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
        sansCode.variable,
      )}
    >
      <body className="mx-auto flex min-h-dvh max-w-xl flex-col pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] antialiased">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-primary-foreground focus-visible:no-underline"
        >
          skip to content
        </a>
        {/* Each content page closes with Chrome. Chrome wraps the nav in
            bottom safe-area padding. mt-auto pins the nav to the
            bottom-left of short pages. rss, x, and github appear on the
            home page only. The 404 page renders its own back link at the
            bottom left. */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col"
        >
          {children}
        </main>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
