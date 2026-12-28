const KEY = 'gold-store.demo.favorites.v1'
const CHANGE = 'gold-store:favorites-changed'
let fallback = '[]'
let memoryOnly = false

export function getFavoriteSnapshot() {
  if (typeof window === 'undefined') return '[]'
  if (memoryOnly) return fallback
  try { return window.localStorage.getItem(KEY) ?? '[]' }
  catch { return fallback }
}

export function parseFavorites(value) {
  try {
    const ids = JSON.parse(value)
    return Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []
  } catch { return [] }
}

export function subscribeFavorites(listener) {
  const change = event => {
    if (event.key === KEY || event.key === null) listener()
  }
  window.addEventListener('storage', change)
  window.addEventListener(CHANGE, listener)
  return () => {
    window.removeEventListener('storage', change)
    window.removeEventListener(CHANGE, listener)
  }
}

export function toggleFavorite(id) {
  const ids = parseFavorites(getFavoriteSnapshot())
  const next = ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]
  fallback = JSON.stringify(next)
  try { window.localStorage.setItem(KEY, fallback) }
  catch { memoryOnly = true }
  window.dispatchEvent(new Event(CHANGE))
}
