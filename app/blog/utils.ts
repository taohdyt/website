import fs from 'fs'
import path from 'path'
import { cache } from 'react'
import {
  parseFrontmatter,
  type BlogMetadata,
  type PublishedAt,
} from './frontmatter'
import { isBlogSlug, parseBlogSlug, type BlogSlug } from './slug'
import { parseSitePath, type SitePath } from 'app/lib/site'

const POSTS_DIR = path.join(process.cwd(), 'app', 'blog', 'posts')

export type { BlogSlug }
export { isBlogSlug, parseBlogSlug }

export type BlogPost = {
  metadata: BlogMetadata
  slug: BlogSlug
  content: string
}

export function blogPostPath(slug: BlogSlug): SitePath {
  return parseSitePath(`/blog/${slug}`)
}

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) {
    return []
  }

  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx')
}

function readMDXFile(filePath: string) {
  const rawContent = fs.readFileSync(filePath, 'utf-8')
  try {
    return parseFrontmatter(rawContent)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    throw new Error(`Invalid blog post at ${filePath}: ${detail}`)
  }
}

function getMDXData(dir: string): BlogPost[] {
  return getMDXFiles(dir).map((file) => {
    const slug = parseBlogSlug(path.basename(file, path.extname(file)))
    const { metadata, content } = readMDXFile(path.join(dir, file))
    return { metadata, slug, content }
  })
}

export const getBlogPosts = cache((): BlogPost[] => {
  return getMDXData(POSTS_DIR).sort((a, b) =>
    b.metadata.publishedAt.localeCompare(a.metadata.publishedAt),
  )
})

export function getBlogPost(slug: BlogSlug) {
  return getBlogPosts().find((post) => post.slug === slug)
}

export function formatDate(date: PublishedAt) {
  return date.split('T')[0]
}
