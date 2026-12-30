import ReviewReactionIcon from '../ui/ReviewReactionIcon.jsx'
import '../../styles/review-preview.css'

export default function ReviewPreview({ review, compact = false }) {
  return <div className={'gold-review-preview' + (compact ? ' gold-review-preview-compact' : '')}>
    <p className={compact ? 'gold-home-review-text' : undefined}>{review.text}</p>
    <div className="gold-review-preview-author">
      <ReviewReactionIcon value={review.reaction} size={22}/>
      <span>{review.name}</span>
      {!compact && review.date && <small>{review.date}</small>}
    </div>
  </div>
}
