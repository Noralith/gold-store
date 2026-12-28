import useFavorite from '../../hooks/useFavorite.js'
import useProductReviews from '../../hooks/useProductReviews.js'
import { Link } from 'react-router-dom'
import ActionLink from './ActionLink.jsx'

const money = value => new Intl.NumberFormat('fa-IR').format(value)
const ratingNumber = value => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(value)

export default function ProductCard({ product, showDiscount = false, destination }) {
  const [favorite, toggleFavorite] = useFavorite(product.id)
  const { rating, reviewCount } = useProductReviews(product.id)
  const href = destination ?? `/product/${product.id}`
  const discount = showDiscount && product.oldPrice > product.price
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  return (
    <article className="gold-home-card overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-[color:var(--color-bg)] p-[10px]">
      <div className="relative">
        <Link to={href} className="relative block">
          <img src={product.src} alt={product.title} loading="lazy" className="block aspect-[228/230] w-full object-contain"/>
          {discount > 0 && <span className="absolute left-2 top-2 rounded-full bg-[color:var(--color-border)] px-2 py-1 text-[11px]">{money(discount)}٪</span>}
        </Link>
        <button type="button" aria-label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'} aria-pressed={favorite} onClick={toggleFavorite} className="absolute right-2 top-2 grid size-8 cursor-pointer place-items-center rounded-full border border-[color:var(--color-border)] bg-white text-[color:var(--color-button)]">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill={favorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5"><path d="M20.8 8.7c0 3.3-7.1 8-8.8 9.3-1.7-1.3-8.8-6-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/></svg>
        </button>
      </div>
      <Link to={href} className="gold-home-card-title">{product.title}</Link>
      <p className="gold-home-card-rating">
        {rating==null ? 'هنوز امتیازی ثبت نشده' : <><span aria-hidden="true">★</span> {ratingNumber(rating)} از ۵ ({money(reviewCount)} نظر)</>}
      </p>
      <div className="gold-home-card-price">
        <span className="text-xs font-semibold text-[color:var(--color-button)]">{money(product.price)} تومان</span>
        {showDiscount && product.oldPrice > product.price && <del className="text-[10px]">{money(product.oldPrice)}</del>}
      </div>
      <ActionLink to={href} size="card" className="mt-3">خرید</ActionLink>
    </article>
  )
}
