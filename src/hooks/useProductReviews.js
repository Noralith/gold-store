import { useSyncExternalStore } from 'react'
import { getReviews, reviewStore, reviewSummary } from '../services/demoReviews.js'

export default function useProductReviews(productId) {
  const raw = useSyncExternalStore(reviewStore.subscribe, reviewStore.snapshot, reviewStore.emptySnapshot)
  const reviews = getReviews(productId, raw)
  return { reviews, ...reviewSummary(reviews) }
}
