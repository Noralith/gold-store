import { Link } from 'react-router-dom'
import useFavorite from '../../hooks/useFavorite.js'
import useProductReviews from '../../hooks/useProductReviews.js'
import { discountPercent } from '../../data/shopFilters.js'

const money = value => new Intl.NumberFormat('fa-IR').format(value)

export default function ShopProductCard({ product, selected }) {
  const [favorite, toggleFavorite] = useFavorite(product.id)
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
        {!product.available ? <span className="shop-product-badge">ناموجود</span> : discount > 0 ? <span className="shop-product-badge">{money(discount)}٪</span> : null}
        <button type="button" className="shop-product-heart" aria-label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'} aria-pressed={favorite} onClick={toggleFavorite}>
          <svg viewBox="0 0 24 24" fill={favorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 8.7c0 3.3-7.1 8-8.8 9.3-1.7-1.3-8.8-6-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/></svg>
        </button>
      </div>
      <Link to={href} className="shop-product-title">{product.title}</Link>
      <p className="shop-product-rating">
        {rating == null ? 'هنوز امتیازی ثبت نشده' : <><span aria-hidden="true">★</span> {new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 }).format(rating)} از ۵ ({money(reviewCount)} نظر)</>}
      </p>
      <div className="shop-product-price">
        <strong>{money(product.price)} تومان</strong>
        {discount > 0 && <del>{money(product.oldPrice)}</del>}
      </div>
      {product.available ? (
        <Link className="shop-button shop-product-buy" to={href}>خرید</Link>
      ) : (
        <button type="button" className="shop-button shop-product-buy" disabled>خرید</button>
      )}
    </article>
  )
}
