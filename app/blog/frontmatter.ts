import { parse } from 'yaml'

export type PublishedAt = string & { readonly __brand: 'PublishedAt' }

export type BlogMetadata = {
  title: string
  publishedAt: PublishedAt
  summary: string
  image?: string
}

const FRONTMATTER_PATTERN = /^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isPublishedAt(value: string): value is PublishedAt {
  const datePart = value.slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    return false
  }

  const date = new Date(`${datePart}T00:00:00.000Z`)
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === datePart
  )
}

export function parsePublishedAt(value: string): PublishedAt {
  if (!isPublishedAt(value)) {
    throw new Error(
      'Frontmatter field "publishedAt" must be a valid YYYY-MM-DD date or ISO datetime.',
    )
  }

  return value
}

export function parseFrontmatter(fileContent: string): {
  metadata: BlogMetadata
  content: string
} {
  const match = FRONTMATTER_PATTERN.exec(fileContent)
  if (!match) {
    throw new Error(
      'Missing YAML frontmatter. Start the file with a --- block.',
    )
  }

  const source = match[1]
  if (source === undefined) {
    throw new Error(
      'Missing YAML frontmatter. Start the file with a --- block.',
    )
  }

  let raw: unknown
  try {
    raw = parse(source)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    throw new Error(`Invalid YAML frontmatter: ${detail}`)
  }

  if (!isRecord(raw)) {
    throw new Error('Frontmatter must be a YAML mapping.')
  }

  const { title, publishedAt, summary, image } = raw

  if (typeof title !== 'string' || !title.trim()) {
    throw new Error('Frontmatter field "title" must be a non-empty string.')
  }
  if (typeof publishedAt !== 'string') {
    throw new Error(
      'Frontmatter field "publishedAt" must be a valid YYYY-MM-DD date or ISO datetime.',
    )
  }
  if (typeof summary !== 'string' || !summary.trim()) {
    throw new Error('Frontmatter field "summary" must be a non-empty string.')
  }
  if (image !== undefined && (typeof image !== 'string' || !image.trim())) {
    throw new Error(
      'Frontmatter field "image" must be a non-empty string when provided.',
    )
  }

  return {
    metadata: {
      title: title.trim(),
      publishedAt: parsePublishedAt(publishedAt),
      summary: summary.trim(),
      ...(typeof image === 'string' ? { image: image.trim() } : {}),
    },
    content: fileContent.slice(match[0].length).trim(),
  }
}
