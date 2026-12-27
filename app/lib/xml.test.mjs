import test from 'node:test'
import assert from 'node:assert/strict'
import { escapeXml } from './xml.ts'

test('escapes XML reserved characters', () => {
  assert.equal(
    escapeXml(`Tom & "Jerry" <tag> 'quote'`),
    'Tom &amp; &quot;Jerry&quot; &lt;tag&gt; &apos;quote&apos;',
  )
})
