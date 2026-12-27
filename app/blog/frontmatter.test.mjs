import test from 'node:test'
import assert from 'node:assert/strict'
import { parseFrontmatter } from './frontmatter.ts'

test('parses valid YAML frontmatter and preserves the article body', () => {
  const result = parseFrontmatter(`---
title: "A test post"
publishedAt: "2026-12-18"
summary: "A short summary: with punctuation."
image: /images/test.png
---

# Hello

Article body.
`)

  assert.deepEqual(result.metadata, {
    title: 'A test post',
    publishedAt: '2026-12-18',
    summary: 'A short summary: with punctuation.',
    image: '/images/test.png',
  })
  assert.equal(result.content, '# Hello\n\nArticle body.')
})

test('rejects missing frontmatter', () => {
  assert.throws(
    () => parseFrontmatter('# No metadata'),
    /Missing YAML frontmatter/,
  )
})

test('rejects malformed YAML', () => {
  assert.throws(
    () => parseFrontmatter('---\ntitle: [unterminated\n---\nBody'),
    /Invalid YAML frontmatter/,
  )
})

test('rejects missing required fields', () => {
  assert.throws(
    () => parseFrontmatter('---\ntitle: Only a title\n---\nBody'),
    /publishedAt/,
  )
})

test('rejects impossible publication dates', () => {
  assert.throws(
    () =>
      parseFrontmatter(`---
title: Invalid date
publishedAt: "2026-02-30"
summary: A summary
---
Body`),
    /valid YYYY-MM-DD/,
  )
})

test('rejects an invalid publishedAt value through the branded parser', () => {
  assert.throws(
    () =>
      parseFrontmatter(`---
title: Invalid date
publishedAt: "not-a-date"
summary: A summary
---
Body`),
    /valid YYYY-MM-DD/,
  )
})

test('trims required string fields', () => {
  const result = parseFrontmatter(`---
title: "  Padded title  "
publishedAt: "2026-12-18"
summary: "  Padded summary  "
---
Body`)

  assert.equal(result.metadata.title, 'Padded title')
  assert.equal(result.metadata.summary, 'Padded summary')
})
