import fs from 'fs'
import path from 'path'
import { cache } from 'react'
import { parseFrontmatter, type BlogMetadata } from './frontmatter'

const POSTS_DIR = path.join(process.cwd(), 'app', 'blog', 'posts')
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export type BlogPost = {
  metadata: BlogMetadata
  slug: string
  content: string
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
    const slug = path.basename(file, path.extname(file))
    if (!SLUG_PATTERN.test(slug)) {
      throw new Error(
        `Invalid blog post filename "${file}". Use lowercase kebab-case slugs.`
      )
    }

    const { metadata, content } = readMDXFile(path.join(dir, file))
    return { metadata, slug, content }
  })
}

export const getBlogPosts = cache((): BlogPost[] => {
  return getMDXData(POSTS_DIR).sort((a, b) =>
    b.metadata.publishedAt.localeCompare(a.metadata.publishedAt)
  )
})

export function getBlogPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug)
}

export function formatDate(date: string) {
  return date.split('T')[0]
}
