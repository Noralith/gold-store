import '../../styles/star-rating.css'

const starPath = 'M12 2.7l2.9 5.9 6.5.95-4.7 4.59 1.11 6.48L12 17.56l-5.81 3.06 1.11-6.48-4.7-4.59 6.5-.95L12 2.7Z'
const number = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 })

export default function StarRating({ rating, reviewCount, compact = false }) {
  const hasRating = typeof rating === 'number' && Number.isFinite(rating)
  // Round to the same precision as the number shown to the customer.
  const value = hasRating ? Math.round(Math.min(5, Math.max(0, rating)) * 10) / 10 : 0
  return <span className={'gold-rating' + (compact ? ' gold-rating-compact' : '')}>
    <span className="gold-rating-stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, value - index)) * 100
        return <span className="gold-rating-star" key={index} style={{ '--star-fill': fill + '%' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d={starPath}/></svg>
          <svg className="gold-rating-star-fill" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d={starPath}/></svg>
        </span>
      })}
    </span>
    <span className="gold-rating-caption">{hasRating ? `${number.format(value)} از ۵ (${number.format(reviewCount ?? 0)} نظر)` : 'هنوز امتیازی ثبت نشده'}</span>
  </span>
}
