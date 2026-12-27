import test from 'node:test'
import assert from 'node:assert/strict'
import { serializeJsonLd } from './json-ld.ts'

test('escapes less-than signs so JSON-LD cannot break out of a script tag', () => {
  const serialized = serializeJsonLd({ headline: '</script><script>alert(1)' })
  assert.equal(serialized.includes('<'), false)
  assert.match(serialized, /\\u003c\/script>/)
})
