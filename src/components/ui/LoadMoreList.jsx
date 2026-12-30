import { useId, useState } from 'react'
import ActionButton from './ActionButton.jsx'
import { getLoadMoreView, LOAD_MORE_STEP } from '../../utils/loadMore.js'

export default function LoadMoreList({
  items,
  renderItem,
  listClassName = '',
  emptyContent = null,
}) {
  const listId = useId()
  const [limit, setLimit] = useState(LOAD_MORE_STEP)
  const { visibleItems, hasMore, nextLimit } = getLoadMoreView(items, limit)
  const fa = value => value.toLocaleString('fa-IR')

  return (
    <>
      <div id={listId} className={listClassName}>
        {visibleItems.length ? visibleItems.map(renderItem) : emptyContent}
      </div>
      {hasMore && (
        <div className="mt-3 flex justify-center">
          <ActionButton size="compact" aria-controls={listId}
            aria-label="نمایش دیدگاه‌های بیشتر" onClick={() => setLimit(nextLimit)}>
            نمایش بیشتر
          </ActionButton>
        </div>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {fa(visibleItems.length)} از {fa(items.length)} دیدگاه نمایش داده شده است.
      </span>
    </>
  )
}
