export type OverlayHistoryKey = 'project-case-study' | 'certificate-lightbox' | 'resume-preview'

const STATE_KEY = '__portfolioOverlay'

function hasOverlayHistory(key: OverlayHistoryKey) {
  const state = window.history.state
  return state !== null && typeof state === 'object' && state[STATE_KEY] === key
}

export function pushOverlayHistory(key: OverlayHistoryKey) {
  const state = window.history.state
  const current = state !== null && typeof state === 'object' ? state : {}
  window.history.pushState({ ...current, [STATE_KEY]: key }, '', window.location.href)
}

export function backFromOverlay(key: OverlayHistoryKey) {
  if (!hasOverlayHistory(key)) return false
  window.history.back()
  return true
}
