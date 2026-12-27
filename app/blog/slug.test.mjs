import test from 'node:test'
import assert from 'node:assert/strict'
import { isBlogSlug, parseBlogSlug } from './slug.ts'

test('accepts lowercase kebab-case blog slugs', () => {
  assert.equal(isBlogSlug('hello-world'), true)
  assert.equal(parseBlogSlug('hello-world'), 'hello-world')
})

test('rejects blog slugs that are not lowercase kebab-case', () => {
  assert.equal(isBlogSlug('Hello'), false)
  assert.equal(isBlogSlug('hello_world'), false)
  assert.throws(() => parseBlogSlug('Hello World'), /kebab-case/)
})
