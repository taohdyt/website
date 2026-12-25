import test from 'node:test'
import assert from 'node:assert/strict'
import { slugify } from './text.ts'

test('slugifies heading text', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world')
  assert.equal(slugify('Fish & Chips'), 'fish-and-chips')
  assert.equal(slugify('  Multiple   Spaces  '), 'multiple-spaces')
})
