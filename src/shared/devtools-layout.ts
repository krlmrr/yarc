import { PANE_BAR, SPLIT_GAP } from './split.ts'
import type { Rect } from './types.ts'

export const DEVTOOLS_WIDTH = { min: 280, max: 1200 }
export const DEVTOOLS_HEIGHT = { min: 160, max: 1200 }
const PAGE_MIN = { width: 320, height: 200 }

export interface DevtoolsDock {
  bottom: boolean
  width: number
  height: number
}

function sizeWithin(span: number, wanted: number, limits: { min: number; max: number }, pageMin: number): number {
  const roomy = Math.max(limits.min, Math.min(wanted, limits.max, span - pageMin - SPLIT_GAP))
  return Math.round(Math.max(0, Math.min(roomy, span - SPLIT_GAP)))
}

export function devtoolsWidthWithin(contentWidth: number, wanted: number): number {
  return sizeWithin(contentWidth, wanted, DEVTOOLS_WIDTH, PAGE_MIN.width)
}

/** `wanted` counts their bar too. */
export function devtoolsHeightWithin(contentHeight: number, wanted: number): number {
  return sizeWithin(contentHeight, wanted, DEVTOOLS_HEIGHT, PAGE_MIN.height)
}

export function dockedDevtoolsLayout(content: Rect, dock: DevtoolsDock): { page: Rect; bar: Rect; devtools: Rect } {
  if (dock.bottom) {
    const height = devtoolsHeightWithin(content.height, dock.height)
    const pageHeight = Math.max(0, content.height - height - SPLIT_GAP)
    const y = content.y + pageHeight + SPLIT_GAP
    return {
      page: { ...content, height: pageHeight },
      bar: { x: content.x, y, width: content.width, height: PANE_BAR },
      devtools: { x: content.x, y: y + PANE_BAR, width: content.width, height: Math.max(0, height - PANE_BAR) }
    }
  }
  const width = devtoolsWidthWithin(content.width, dock.width)
  const pageWidth = Math.max(0, content.width - width - SPLIT_GAP)
  const x = content.x + pageWidth + SPLIT_GAP
  return {
    page: { ...content, width: pageWidth },
    bar: { x, y: content.y, width, height: PANE_BAR },
    devtools: { x, y: content.y + PANE_BAR, width, height: Math.max(0, content.height - PANE_BAR) }
  }
}
