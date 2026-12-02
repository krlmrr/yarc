import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DEVTOOLS_HEIGHT, DEVTOOLS_WIDTH, devtoolsHeightWithin, devtoolsWidthWithin, dockedDevtoolsLayout } from '../../src/shared/devtools-layout.ts'

const right = (width: number) => ({ bottom: false, width, height: 320 })
const below = (height: number) => ({ bottom: true, width: 480, height })

test('docked DevTools take the right of the page area, under their bar, with a split gap before them', () => {
  const layout = dockedDevtoolsLayout({ x: 268, y: 8, width: 1200, height: 800 }, right(480))
  assert.deepEqual(layout.page, { x: 268, y: 8, width: 714, height: 800 })
  assert.deepEqual(layout.bar, { x: 988, y: 8, width: 480, height: 32 })
  assert.deepEqual(layout.devtools, { x: 988, y: 40, width: 480, height: 768 })
})

test('docked to the bottom, DevTools and their bar take the full width under the page, with a split gap above them', () => {
  const layout = dockedDevtoolsLayout({ x: 268, y: 8, width: 1200, height: 800 }, below(320))
  assert.deepEqual(layout.page, { x: 268, y: 8, width: 1200, height: 474 })
  assert.deepEqual(layout.bar, { x: 268, y: 488, width: 1200, height: 32 })
  assert.deepEqual(layout.devtools, { x: 268, y: 520, width: 1200, height: 288 })
})

test('DevTools keep the page at least 320px wide, and are never narrower than their minimum', () => {
  assert.equal(devtoolsWidthWithin(1000, 900), 674)
  assert.equal(devtoolsWidthWithin(1000, 100), DEVTOOLS_WIDTH.min)
  assert.equal(devtoolsWidthWithin(4000, 3000), DEVTOOLS_WIDTH.max)
  assert.equal(devtoolsWidthWithin(500, 480), DEVTOOLS_WIDTH.min)
})

test('DevTools below keep the page at least 200px tall, and are never shorter than their minimum', () => {
  assert.equal(devtoolsHeightWithin(800, 700), 594)
  assert.equal(devtoolsHeightWithin(800, 50), DEVTOOLS_HEIGHT.min)
  assert.equal(devtoolsHeightWithin(4000, 3000), DEVTOOLS_HEIGHT.max)
})

test('in a content area too narrow for both, DevTools still end inside it', () => {
  const layout = dockedDevtoolsLayout({ x: 480, y: 8, width: 100, height: 600 }, right(480))
  assert.equal(layout.page.width, 0)
  assert.equal(layout.devtools.x + layout.devtools.width, 580)
})
