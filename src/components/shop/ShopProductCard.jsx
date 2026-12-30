import { Link } from 'react-router-dom'
import FavoriteButton from '../ui/FavoriteButton.jsx'
import { formatNumber } from '../../utils/formatNumber.js'
import useProductReviews from '../../hooks/useProductReviews.js'
import StarRating from '../ui/StarRating.jsx'
import { discountPercent } from '../../data/shopFilters.js'

export default function ShopProductCard({ product, selected }) {
  const { rating, reviewCount } = useProductReviews(product.id)
  const discount = discountPercent(product)
  const href = `/product/${encodeURIComponent(product.id)}`

  return (
    <article className={`shop-product-card ${selected ? 'shop-product-selected' : ''}`}>
      <div className="shop-product-picture">
        <Link to={href} aria-label={`مشاهده ${product.title}`} className="shop-product-image-link">
          {product.src ? <img src={product.src} alt={product.title} width="228" height="230" loading="lazy" /> : (
            <span className="shop-product-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true"><path d="M3 9 7 4h10l4 5-9 12L3 9Zm0 0h18M7 4l5 17 5-17"/></svg>
              تصویر محصول
            </span>
          )}
        </Link>
        {!product.available ? <span className="shop-product-badge">ناموجود</span> : discount > 0 ? <span className="shop-product-badge">{formatNumber(discount)}٪</span> : null}
        <FavoriteButton productId={product.id} rounded className="shop-product-heart" />
      </div>
      <Link to={href} className="shop-product-title">{product.title}</Link>
      <p className="shop-product-rating">
        <StarRating rating={rating} reviewCount={reviewCount} compact/>
      </p>
      <div className="shop-product-price">
        <strong>{formatNumber(product.price)} تومان</strong>
        {discount > 0 && <del>{formatNumber(product.oldPrice)}</del>}
      </div>
      {product.available ? (
        <Link className="shop-button shop-product-buy" to={href}>خرید</Link>
      ) : (
        <button type="button" className="shop-button shop-product-buy" disabled>خرید</button>
      )}
    </article>
  )
}
