import { expect, test } from 'vitest'
import { parseHash } from './useRoute.js'

test.each([
  ['', []],
  ['#/', []],
  ['#/quick', ['quick']],
  ['#/quick/skills', ['quick', 'skills']],
])('parses %s', (hash, expected) => {
  expect(parseHash(hash)).toEqual(expected)
})
