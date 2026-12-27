import { isValidElement, type ReactNode } from 'react'

export function toPlainText(node: unknown): string {
  if (node == null || typeof node === 'boolean') {
    return ''
  }

  if (
    typeof node === 'string' ||
    typeof node === 'number' ||
    typeof node === 'bigint'
  ) {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(toPlainText).join('')
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return toPlainText(node.props.children)
  }

  return ''
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/&/g, '-and-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '')
}
