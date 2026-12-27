// Site identity lives in this file. Metadata, the sitemap, robots, RSS,
// JSON-LD, and OG images read from here.
//
// The canonical origin is the production custom domain. SITE_URL may override
// it, for example on a staging environment.

import type { PublishedAt } from 'app/blog/frontmatter'

export type SiteOrigin = string & { readonly __brand: 'SiteOrigin' }
export type SitePath = string & { readonly __brand: 'SitePath' }
export type AbsoluteUrl = string & { readonly __brand: 'AbsoluteUrl' }

function isHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function isSiteOrigin(value: string): value is SiteOrigin {
  if (!isHttpUrl(value)) {
    return false
  }

  return new URL(value).origin === value
}

export function isSitePath(value: string): value is SitePath {
  return value.startsWith('/')
}

export function isAbsoluteUrl(value: string): value is AbsoluteUrl {
  return isHttpUrl(value)
}

export function parseSitePath(value: string): SitePath {
  if (!isSitePath(value)) {
    throw new Error(`Site path must start with "/". Received: ${value}`)
  }

  return value
}

function parseSiteOrigin(value: string | undefined): SiteOrigin {
  const candidate = value?.trim() || 'https://taohdyt.dev'

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    throw new Error(
      `SITE_URL must be an absolute http(s) URL. Received: ${candidate}`,
    )
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`SITE_URL must use http or https. Received: ${candidate}`)
  }

  const origin = url.origin
  if (!isSiteOrigin(origin)) {
    throw new Error(
      `SITE_URL must be an absolute http(s) URL. Received: ${candidate}`,
    )
  }

  return origin
}

function parseAbsoluteUrl(value: string): AbsoluteUrl {
  if (!isAbsoluteUrl(value)) {
    throw new Error(`Expected an absolute http(s) URL. Received: ${value}`)
  }

  return value
}

export const site = {
  url: parseSiteOrigin(process.env.SITE_URL),
  title: 'taohdyt',
  name: 'taohdyt',
  description: 'learner, nothing else.',
  locale: 'en_US',
  language: 'en',
} as const

export function absoluteUrl(pathOrUrl: string): AbsoluteUrl {
  if (isAbsoluteUrl(pathOrUrl)) {
    return pathOrUrl
  }

  if (pathOrUrl === '' || pathOrUrl === '/') {
    return parseAbsoluteUrl(site.url)
  }

  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return parseAbsoluteUrl(`${site.url}${path}`)
}

export const rssAlternate = {
  types: {
    'application/rss+xml': '/rss',
  },
} as const

export const siteLogoPath = parseSitePath('/365306763.png')

export function resolveImageUrl(image?: string): AbsoluteUrl {
  return absoluteUrl(image ?? siteLogoPath)
}

type WebsiteSocialInput = {
  kind: 'website'
  title: string
  description: string
  path: SitePath
  image?: string
}

type ArticleSocialInput = {
  kind: 'article'
  title: string
  description: string
  path: SitePath
  publishedTime: PublishedAt
  image?: string
}

export type SocialMetadataInput = WebsiteSocialInput | ArticleSocialInput

function openGraphFields(input: SocialMetadataInput, imageUrl: AbsoluteUrl) {
  const base = {
    title: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    siteName: site.name,
    locale: site.locale,
    images: [{ url: imageUrl }],
  }

  switch (input.kind) {
    case 'article':
      return {
        ...base,
        type: 'article' as const,
        publishedTime: input.publishedTime,
      }
    case 'website':
      return {
        ...base,
        type: 'website' as const,
      }
    default: {
      const _exhaustive: never = input
      return _exhaustive
    }
  }
}

export function pageSocialMetadata(input: SocialMetadataInput) {
  const imageUrl = resolveImageUrl(input.image)

  return {
    openGraph: openGraphFields(input, imageUrl),
    twitter: {
      card: 'summary_large_image' as const,
      title: input.title,
      description: input.description,
      images: [imageUrl],
    },
  }
}

type WebsitePage = {
  kind: 'website'
  path: SitePath
  title: string
  description: string
}

type InheritedPage = {
  kind: 'inherited'
  path: SitePath
  socialTitle: string
  socialDescription: string
}

type ArticlePage = {
  kind: 'article'
  path: SitePath
  title: string
  description: string
  publishedTime: PublishedAt
  image?: string
}

export type PageMetadataInput = WebsitePage | InheritedPage | ArticlePage

export function pageMetadata(input: PageMetadataInput) {
  const alternates = {
    canonical: input.path,
    ...rssAlternate,
  }

  switch (input.kind) {
    case 'article':
      return {
        title: input.title,
        description: input.description,
        alternates,
        ...pageSocialMetadata({
          kind: 'article',
          title: input.title,
          description: input.description,
          path: input.path,
          publishedTime: input.publishedTime,
          image: input.image,
        }),
      }
    case 'inherited':
      return {
        alternates,
        ...pageSocialMetadata({
          kind: 'website',
          title: input.socialTitle,
          description: input.socialDescription,
          path: input.path,
        }),
      }
    case 'website':
      return {
        title: input.title,
        description: input.description,
        alternates,
        ...pageSocialMetadata({
          kind: 'website',
          title: input.title,
          description: input.description,
          path: input.path,
        }),
      }
    default: {
      const _exhaustive: never = input
      return _exhaustive
    }
  }
}
