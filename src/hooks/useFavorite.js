import { useSyncExternalStore } from 'react'
import { getFavoriteSnapshot, parseFavorites, subscribeFavorites, toggleFavorite } from '../services/demoFavorites.js'

const empty = () => '[]'

export function useFavoriteIds() {
  const snapshot = useSyncExternalStore(subscribeFavorites, getFavoriteSnapshot, empty)
  return parseFavorites(snapshot)
}

export default function useFavorite(id) {
  const ids = useFavoriteIds()
  return [ids.includes(id), () => toggleFavorite(id)]
}
