import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { slugify, toPlainText } from './text.ts'

test('slugifies heading text', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world')
  assert.equal(slugify('Fish & Chips'), 'fish-and-chips')
  assert.equal(slugify('  Multiple   Spaces  '), 'multiple-spaces')
})

test('reads plain text from strings, numbers, and nested arrays', () => {
  assert.equal(toPlainText('Hello'), 'Hello')
  assert.equal(toPlainText(12), '12')
  assert.equal(toPlainText(['Fish', ' ', 'Chips']), 'Fish Chips')
  assert.equal(toPlainText(null), '')
  assert.equal(toPlainText(false), '')
})

test('reads plain text from a React element tree', () => {
  const node = createElement(
    'span',
    null,
    'Hello',
    createElement('em', null, ' world'),
  )
  assert.equal(toPlainText(node), 'Hello world')
})
