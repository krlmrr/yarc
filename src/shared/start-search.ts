import type { CommandBarPlace } from './types.ts'

const START_SEARCH = { maxWidth: 640, sideMargin: 24, topShare: 0.23, minTop: 32, maxTop: 184 }

/** In the start page's area: where its search box sits, and so where ⌘T opens the command bar, right over it. */
export function startSearchPlace(area: { width: number }, windowHeight: number): CommandBarPlace {
  const width = Math.max(0, Math.min(START_SEARCH.maxWidth, area.width - 2 * START_SEARCH.sideMargin))
  const top = Math.min(Math.max(windowHeight * START_SEARCH.topShare, START_SEARCH.minTop), START_SEARCH.maxTop)
  return { x: Math.round((area.width - width) / 2), y: Math.round(top), width: Math.round(width) }
}
