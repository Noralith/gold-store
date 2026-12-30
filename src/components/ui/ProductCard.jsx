import FavoriteButton from './FavoriteButton.jsx'
import { formatNumber } from '../../utils/formatNumber.js'
import { discountPercent } from '../../data/shopFilters.js'
import useProductReviews from '../../hooks/useProductReviews.js'
import { Link } from 'react-router-dom'
import ActionLink from './ActionLink.jsx'
import StarRating from './StarRating.jsx'

export default function ProductCard({ product, showDiscount = false, destination }) {
  const { rating, reviewCount } = useProductReviews(product.id)
  const href = destination ?? `/product/${product.id}`
  const discount = showDiscount ? discountPercent(product) : 0

  return (
    <article className="gold-home-card overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-[color:var(--color-bg)] p-[10px]">
      <div className="relative">
        <Link to={href} className="gold-home-card-image relative block">
          <img src={product.src} alt={product.title} loading="lazy" className="block aspect-[228/230] w-full object-contain"/>
          {discount > 0 && <span className="absolute left-2 top-2 rounded-full bg-[color:var(--color-border)] px-2 py-1 text-[11px]">{formatNumber(discount)}٪</span>}
        </Link>
        <FavoriteButton productId={product.id} iconClassName="size-4" className="gold-home-card-heart absolute right-2 top-2 grid size-8 cursor-pointer place-items-center rounded-full border border-[color:var(--color-border)] bg-white text-[color:var(--color-button)]" />
      </div>
      <Link to={href} className="gold-home-card-title">{product.title}</Link>
      <p className="gold-home-card-rating">
        <StarRating rating={rating} reviewCount={reviewCount} compact/>
      </p>
      <div className="gold-home-card-price">
        <span className="text-xs font-semibold text-[color:var(--color-button)]">{formatNumber(product.price)} تومان</span>
        {showDiscount && product.oldPrice > product.price && <del className="text-[10px]">{formatNumber(product.oldPrice)}</del>}
      </div>
      <ActionLink to={href} size="card" className="mt-3">خرید</ActionLink>
    </article>
  )
}
