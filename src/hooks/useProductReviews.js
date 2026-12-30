import useStoreSnapshot from './useStoreSnapshot.js'
import { getReviews, reviewStore, reviewSummary } from '../services/demoReviews.js'

export default function useProductReviews(productId) {
  const raw = useStoreSnapshot(reviewStore)
  const reviews = getReviews(productId, raw)
  return { reviews, ...reviewSummary(reviews) }
}
