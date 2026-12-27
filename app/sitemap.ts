import type { MetadataRoute } from 'next'
import { blogPostPath, getBlogPosts } from 'app/blog/utils'
import { absoluteUrl } from 'app/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts()
  const latestPostDate = posts[0]?.metadata.publishedAt

  const routes = ['/', '/work', '/blog'].map((route) => ({
    url: absoluteUrl(route),
    ...(latestPostDate ? { lastModified: latestPostDate } : {}),
  }))

  const blogs = posts.map((post) => ({
    url: absoluteUrl(blogPostPath(post.slug)),
    lastModified: post.metadata.publishedAt,
  }))

  return [...routes, ...blogs]
}
