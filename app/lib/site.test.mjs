import test from 'node:test'
import assert from 'node:assert/strict'
import { parsePublishedAt } from '../blog/frontmatter.ts'
import {
  absoluteUrl,
  pageMetadata,
  pageSocialMetadata,
  parseSitePath,
  resolveImageUrl,
  site,
  siteLogoPath,
} from './site.ts'

test('builds absolute URLs from site paths', () => {
  assert.equal(absoluteUrl('/'), site.url)
  assert.equal(absoluteUrl(''), site.url)
  assert.equal(absoluteUrl('/blog'), `${site.url}/blog`)
  assert.equal(absoluteUrl('rss'), `${site.url}/rss`)
  assert.equal(absoluteUrl('https://example.com/x'), 'https://example.com/x')
})

test('resolves the default and custom social images', () => {
  assert.equal(resolveImageUrl(), `${site.url}${siteLogoPath}`)
  assert.equal(
    resolveImageUrl('/images/post.png'),
    `${site.url}/images/post.png`,
  )
})

test('website page metadata keeps title, description, canonical, and social tags together', () => {
  const metadata = pageMetadata({
    kind: 'website',
    title: 'blog',
    description: 'read my blog.',
    path: parseSitePath('/blog'),
  })

  assert.equal(metadata.title, 'blog')
  assert.equal(metadata.description, 'read my blog.')
  assert.equal(metadata.alternates.canonical, '/blog')
  assert.equal(metadata.openGraph.url, `${site.url}/blog`)
  assert.equal(metadata.openGraph.type, 'website')
  assert.equal(metadata.openGraph.images[0].url, `${site.url}${siteLogoPath}`)
  assert.equal(metadata.twitter.images[0], `${site.url}${siteLogoPath}`)
})

test('home metadata inherits the document title and states social fields explicitly', () => {
  const metadata = pageMetadata({
    kind: 'inherited',
    path: parseSitePath('/'),
    socialTitle: site.name,
    socialDescription: site.description,
  })

  assert.equal('title' in metadata, false)
  assert.equal('description' in metadata, false)
  assert.equal(metadata.alternates.canonical, '/')
  assert.equal(metadata.openGraph.title, site.name)
  assert.equal(metadata.openGraph.description, site.description)
  assert.equal(metadata.openGraph.url, site.url)
})

test('article metadata requires a publish time and can override the image', () => {
  const metadata = pageMetadata({
    kind: 'article',
    title: 'A post',
    description: 'Summary',
    path: parseSitePath('/blog/a-post'),
    image: '/images/post.png',
    publishedTime: parsePublishedAt('2026-12-18'),
  })

  assert.equal(metadata.title, 'A post')
  assert.equal(metadata.alternates.canonical, '/blog/a-post')
  assert.equal(metadata.openGraph.type, 'article')
  assert.equal(metadata.openGraph.publishedTime, '2026-12-18')
  assert.equal(metadata.openGraph.images[0].url, `${site.url}/images/post.png`)
})

test('website social metadata uses the shared image resolver', () => {
  const metadata = pageSocialMetadata({
    kind: 'website',
    title: site.name,
    description: site.description,
    path: parseSitePath('/'),
  })

  assert.equal(metadata.openGraph.type, 'website')
  assert.equal(metadata.openGraph.url, site.url)
  assert.equal(metadata.openGraph.images[0].url, resolveImageUrl())
})

test('rejects a site path that does not start with a slash', () => {
  assert.throws(() => parseSitePath('blog'), /must start with/)
})
