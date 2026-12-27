export type BlogSlug = string & { readonly __brand: 'BlogSlug' }

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function isBlogSlug(value: string): value is BlogSlug {
  return SLUG_PATTERN.test(value)
}

export function parseBlogSlug(value: string): BlogSlug {
  if (!isBlogSlug(value)) {
    throw new Error(
      `Invalid blog slug "${value}". Use lowercase kebab-case slugs.`,
    )
  }

  return value
}
