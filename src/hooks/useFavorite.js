import { useSyncExternalStore } from 'react'
import { getFavoriteSnapshot, parseFavorites, subscribeFavorites, toggleFavorite } from '../services/demoFavorites.js'

const empty = () => '[]'

export default function useFavorite(id) {
  const snapshot = useSyncExternalStore(subscribeFavorites, getFavoriteSnapshot, empty)
  return [parseFavorites(snapshot).includes(id), () => toggleFavorite(id)]
}
