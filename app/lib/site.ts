// Single source of truth for site identity: metadata, sitemap, robots, RSS,
// JSON-LD, and OG images all read from here.
//
// The canonical origin is the production custom domain. SITE_URL may override it
// (for example, for a staging environment).

function resolveSiteUrl(value: string | undefined) {
  const candidate = value?.trim() || 'https://taohdyt.dev'

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    throw new Error(`SITE_URL must be an absolute http(s) URL. Received: ${candidate}`)
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`SITE_URL must use http or https. Received: ${candidate}`)
  }

  return url.origin
}

export const site = {
  url: resolveSiteUrl(process.env.SITE_URL),
  title: 'taohdyt',
  name: 'taohdyt',
  description: 'learner, nothing else.',
  locale: 'en_US',
  language: 'en',
} as const

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }

  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${site.url}${path}`
}

export const rssAlternate = {
  types: {
    'application/rss+xml': '/rss',
  },
} as const

export const siteLogoPath = '/365306763.png'

export function defaultOgImage() {
  return siteLogoPath
}

export function pageSocialMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const image = defaultOgImage()

  return {
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: site.locale,
      type: 'website' as const,
      images: [{ url: image }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [image],
    },
  }
}
