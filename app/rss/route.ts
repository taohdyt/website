import { site, absoluteUrl } from 'app/lib/site'
import { blogPostPath, getBlogPosts } from 'app/blog/utils'
import { escapeXml } from 'app/lib/xml'

// Prerender at build time. Reading app/blog/posts at request time fails on
// Vercel because that directory is not traced into the serverless function.
// The request then returns HTTP 500.
export const dynamic = 'force-static'

// getBlogPosts returns posts sorted newest-first.
export function GET() {
  const itemsXml = getBlogPosts()
    .map((post) => {
      const postUrl = escapeXml(absoluteUrl(blogPostPath(post.slug)))

      return `<item>
          <title>${escapeXml(post.metadata.title)}</title>
          <link>${postUrl}</link>
          <guid>${postUrl}</guid>
          <description>${escapeXml(post.metadata.summary)}</description>
          <pubDate>${new Date(
            `${post.metadata.publishedAt.slice(0, 10)}T00:00:00.000Z`,
          ).toUTCString()}</pubDate>
        </item>`
    })
    .join('\n')

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
        <title>${escapeXml(site.name)}</title>
        <link>${escapeXml(absoluteUrl('/'))}</link>
        <description>${escapeXml(site.description)}</description>
        <language>${site.language}</language>
        <atom:link href="${escapeXml(absoluteUrl('/rss'))}" rel="self" type="application/rss+xml" />
        ${itemsXml}
    </channel>
  </rss>`

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
