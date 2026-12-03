import type { OverlayMode } from './types'

export const SIDEBAR_PAD = 8
export const SIDEBAR_GAP = 6
export const FLOATING_SIDEBAR_INSET = 4
export const TOP_BAR_HEIGHT = 32
export const URL_FIELD_HEIGHT = 36

export const SIDEBAR_CSS_LENGTHS = {
  '--sidebar-pad': SIDEBAR_PAD,
  '--sidebar-gap': SIDEBAR_GAP,
  '--floating-sidebar-inset': FLOATING_SIDEBAR_INSET,
  '--top-bar-height': TOP_BAR_HEIGHT,
  '--url-field-height': URL_FIELD_HEIGHT
}

export const showsRevealedSidebar = (mode: OverlayMode): boolean => mode.kind === 'sidebar' || (mode.kind === 'extensions' && !!mode.overSidebar)
