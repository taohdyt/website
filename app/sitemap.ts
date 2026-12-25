import type { MetadataRoute } from 'next'
import { getBlogPosts } from 'app/blog/utils'
import { site } from 'app/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts()
  const latestPostDate = posts[0]?.metadata.publishedAt

  const routes = ['', '/work', '/blog'].map((route) => ({
    url: `${site.url}${route}`,
    ...(latestPostDate ? { lastModified: latestPostDate } : {}),
  }))

  const blogs = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  return [...routes, ...blogs]
}
