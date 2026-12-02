import assert from 'node:assert/strict'
import { test } from 'node:test'
import { startSearchPlace } from '../../src/shared/start-search.ts'

test('the start search box is at most 640px wide, centred in its area, its top 23% down the window', () => {
  assert.deepEqual(startSearchPlace({ width: 1200 }, 800), { x: 280, y: 184, width: 640 })
  assert.deepEqual(startSearchPlace({ width: 1200 }, 600), { x: 280, y: 138, width: 640 })
})

test('in a small area the start search box keeps a margin each side and stays near the top', () => {
  assert.deepEqual(startSearchPlace({ width: 500 }, 100), { x: 24, y: 32, width: 452 })
})
