import createDemoStore from './createDemoStore.js'
import { getDemoSession } from './demoAuth.js'
import { DEMO_PROFILE_ID } from './profilePhoto.js'

export const reactions = [
  { id: 'angry', title: 'خشمگین' },
  { id: 'sad', title: 'غمگین' },
  { id: 'neutral', title: 'خنثی' },
  { id: 'smile', title: 'لبخند' },
  { id: 'laugh', title: 'خنده' },
  { id: 'delighted', title: 'خنده شدید' },
]

const store = createDemoStore('gold-store.demo.product-reviews.v1', [])
const demoReviews = [{
  id: 'example-ring-review', productId: 'sample-ring', authorId: 'example-reviewer',
  name: 'کاربر نمونه', text: 'خیلی زیباست؛ بسته‌بندی شیک و زیبایی داشت.',
  reaction: 4, date: 'نمونه آزمایشی', reply: 'خوشحالیم که راضی بودید.',
}, {
  id: 'example-bracelet-review', productId: 'sample-bracelet', authorId: 'example-reviewer-2',
  name: 'کاربر نمونه', text: 'ظرافت دستبند را دوست داشتم؛ برای هدیه انتخاب مناسبی بود.',
  reaction: 4, date: 'نمونه آزمایشی',
}]

export const reviewStore = store
export function getAllReviews(snapshot) {
  return [...store.read(snapshot).filter(item => item && typeof item.productId === 'string' &&
    Number.isInteger(item.reaction) && item.reaction >= 0 && item.reaction < 6 &&
    typeof item.text === 'string'), ...demoReviews]
}
export function getReviews(productId, snapshot) {
  return getAllReviews(snapshot).filter(item => item.productId === productId)
}
export function reviewSummary(reviews) {
  const distribution = Array(6).fill(0)
  for (const review of reviews) distribution[review.reaction]++
  const sum = distribution.reduce((total, count, index) => total + count * (index + 1), 0)
  return {
    rating: reviews.length ? sum / reviews.length / 6 * 5 : null,
    reviewCount: reviews.filter(review => review.text.trim()).length,
    distribution,
  }
}

export function submitDemoReview(productId, text, reaction) {
  if (!getDemoSession()) throw new Error('ابتدا وارد حساب آزمایشی شوید.')
  const trimmed = text.trim()
  if (!trimmed || trimmed.length > 1000 || !Number.isInteger(reaction) || reaction < 0 || reaction > 5) {
    throw new Error('متن نظر و یکی از واکنش‌ها را انتخاب کنید.')
  }
  const item = {
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()), productId,
    authorId: DEMO_PROFILE_ID, name: 'شما (حساب آزمایشی)',
    text: trimmed, reaction, date: new Intl.DateTimeFormat('fa-IR').format(new Date()),
  }
  // One review per demo account/product; a subsequent submission updates it.
  store.write([item, ...store.read().filter(old => old && !(old.productId === productId && old.authorId === DEMO_PROFILE_ID))])
  return item
}
