// Run: node --test lib/markdown.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { escapeMarkdown, codeFence } from './markdown.ts'

test('escapeMarkdown neutralises links, HTML, tables and newlines', () => {
  const out = escapeMarkdown('[x](javascript:alert(1)) <img src=x onerror=a> | a & `b` \\\n# h')
  assert.equal(out, '\\[x\\](javascript:alert(1)) \\<img src=x onerror=a\\> \\| a \\& \\`b\\` \\\\ \\# h')
  assert.ok(!out.includes('\n'))
})

test('escapeMarkdown handles null and non-strings', () => {
  assert.equal(escapeMarkdown(undefined), '')
  assert.equal(escapeMarkdown(42), '42')
})

test('codeFence outgrows backtick runs in the content', () => {
  assert.equal(codeFence('plain'), '```\nplain\n```')
  assert.equal(codeFence('a ``` b'), '````\na ``` b\n````')
})
