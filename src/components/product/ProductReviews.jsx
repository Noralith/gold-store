import { useState } from 'react'
import { Link } from 'react-router-dom'
import useDemoAuth from '../../hooks/useDemoAuth.js'
import ActionLink from '../ui/ActionLink.jsx'
import UserAvatar from '../ui/UserAvatar.jsx'
import ReviewReactionIcon from '../ui/ReviewReactionIcon.jsx'
import ActionButton from '../ui/ActionButton.jsx'
import useProductReviews from '../../hooks/useProductReviews.js'
import { reactions, submitDemoReview } from '../../services/demoReviews.js'

const fa = n => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(n)

function ReviewForm({ productId, onClose }) {
  const [reaction, setReaction] = useState(-1)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const signedIn = useDemoAuth()
  function submit(e) {
    e.preventDefault()
    try { submitDemoReview(productId, text, reaction); onClose() }
    catch (err) { setError(err.message) }
  }
  if (!signedIn) return (
    <div className="pd-review-form">
      <p>برای ثبت نظر باید وارد حساب کاربری شوید. در این نسخه فقط ورود آزمایشی در دسترس است.</p>
      <ActionLink to={'/login?next='+encodeURIComponent('/product/'+productId)}>ورود برای ثبت نظر</ActionLink>
      <button type="button" className="pd-text-button" onClick={onClose}>انصراف</button>
    </div>
  )
  return (
    <form className="pd-review-form" onSubmit={submit}>
      <p>نظر آزمایشی شما فقط در همین مرورگر ذخیره می‌شود.</p>
      <fieldset>
        <legend>احساس شما نسبت به این محصول</legend>
        <div className="pd-reactions">
          {reactions.map((item,i) => <button type="button" key={item.title} aria-pressed={reaction===i} aria-label={item.title} title={item.title} onClick={() => setReaction(i)}><ReviewReactionIcon value={i} size={34} decorative/><small>{item.title}</small></button>)}
        </div>
      </fieldset>
      <label htmlFor="pd-review-text">متن نظر</label>
      <textarea id="pd-review-text" required maxLength={1000} rows={4} value={text} onChange={e => setText(e.target.value)} />
      {error && <p role="alert" className="pd-error">{error}</p>}
      <div className="pd-inline">
        <button type="submit" className="pd-button" disabled={reaction<0 || !text.trim()}>ثبت نظر آزمایشی</button>
        <button type="button" className="pd-text-button" onClick={onClose}>انصراف</button>
      </div>
    </form>
  )
}

export default function ProductReviews({ productId }) {
  const { reviews, rating, distribution, reviewCount } = useProductReviews(productId)
  const [formOpen,setFormOpen] = useState(false)
  const [expanded,setExpanded] = useState(false)
  return (
    <section className="pd-reviews">
      <h2 className="pd-dot-title">نظرات</h2>
      <div className="pd-review-heading">
        <p>نظر خود را برای این محصول ثبت کنید.</p>
        <button type="button" className="pd-button" aria-expanded={formOpen} onClick={() => setFormOpen(v=>!v)}>{formOpen ? 'بستن فرم' : 'افزودن نظر'}</button>
      </div>
      <div className="pd-review-score">
        <p>{rating===null ? 'هنوز امتیازی ثبت نشده' : `★ ${fa(rating)} از ۵ (${fa(reviewCount)} نظر)`}</p>
        <div className="pd-reaction-counts" aria-label="توزیع واکنش‌ها">
          {reactions.map((reaction,i) => <span key={reaction.title} title={reaction.title} aria-label={`${reaction.title}: ${fa(distribution[i])}`}><ReviewReactionIcon value={i} size={23} decorative/> {fa(distribution[i])}</span>)}
        </div>
      </div>
      {formOpen && <ReviewForm productId={productId} onClose={() => setFormOpen(false)}/>}
      {reviews.length ? (expanded ? reviews : reviews.slice(0,1)).map(review => (
        <article className="pd-review-card" key={review.id}>
          <div className="pd-review-author">
            <UserAvatar authorId={review.authorId} name={review.name} className="size-9" />
            <strong>{review.name}</strong>
            <ReviewReactionIcon value={review.reaction} size={26}/>
            <small>{review.date}</small>
          </div>
          <p>{review.text}</p>
          {review.reply && <div className="pd-reply"><strong>پشتیبانی (نمونه): </strong>{review.reply}</div>}
        </article>
      )) : <p className="pd-review-empty">هنوز نظری ثبت نشده است.</p>}
      {reviews.length>1 && <ActionButton size="compact" className="pd-review-more" aria-expanded={expanded} aria-label={expanded ? 'مشاهده کمتر نظرات' : 'مشاهده بیشتر نظرات'} onClick={()=>setExpanded(v=>!v)}>{expanded ? 'کمتر' : 'بیشتر'}</ActionButton>}
      {reviews.some(item=>item.authorId==='demo-account') && <Link className="pd-text-button" to="/account/profile">ویرایش تصویر پروفایل آزمایشی</Link>}
    </section>
  )
}
