export const LOAD_MORE_STEP = 5

// The data source already provides newest-first order. Do not resort or mutate it.
export function getLoadMoreView(items, limit) {
  const visibleItems = items.slice(0, limit)
  return {
    visibleItems,
    hasMore: visibleItems.length < items.length,
    nextLimit: Math.min(items.length, limit + LOAD_MORE_STEP),
  }
}
