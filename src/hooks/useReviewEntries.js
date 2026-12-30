import { useSyncExternalStore } from 'react'
import { findProduct } from '../data/productDetail.js'
import { getAllReviews, reviewStore, reviewSummary } from '../services/demoReviews.js'

export default function useReviewEntries() {
  const snapshot = useSyncExternalStore(reviewStore.subscribe, reviewStore.snapshot, reviewStore.emptySnapshot)
  return getAllReviews(snapshot)
    .map(review => ({ review, product: findProduct(review.productId) }))
    .filter(item => item.product)
}

export function groupReviewEntries(entries) {
  const groups = new Map()
  for (const { review, product } of entries) {
    if (!groups.has(product.id)) groups.set(product.id, { product, reviews: [] })
    groups.get(product.id).reviews.push(review)
  }
  return [...groups.values()].map(group => ({ ...group, ...reviewSummary(group.reviews) }))
}
