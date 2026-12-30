import { Link } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import StarRating from '../components/ui/StarRating.jsx'
import ReviewPreview from '../components/product/ReviewPreview.jsx'
import useReviewEntries, { groupReviewEntries } from '../hooks/useReviewEntries.js'
import '../styles/customer-reviews.css'

export default function CustomerReviewsPage() {
  const groups = groupReviewEntries(useReviewEntries())
  return <Container className="gold-customer-reviews-page">
    <h1>محصولات و نظرات مشتریان</h1>
    {groups.length ? <div className="gold-customer-review-groups">
      {groups.map(({ product, reviews, rating, reviewCount }) => {
        const productPath = '/product/' + encodeURIComponent(product.id)
        return <article className="gold-customer-review-group" key={product.id}>
          <div className="gold-customer-review-product">
            <Link className="gold-customer-review-image" to={productPath}>
              {product.src ? <img src={product.src} alt={product.title} loading="lazy"/> : <span>تصویر موجود نیست</span>}
            </Link>
            <h2><Link to={productPath}>{product.title}</Link></h2>
            <StarRating rating={rating} reviewCount={reviewCount}/>
            <ActionLink to={productPath} size="compact">مشاهده محصول</ActionLink>
          </div>
          <div className="gold-customer-review-comments">
            <h3>نظرات مشتریان</h3>
            {reviews.slice(0,3).map(review => <ReviewPreview key={review.id} review={review}/>)}
            <ActionLink to={productPath + '/reviews'} size="compact">مشاهده همه نظرات</ActionLink>
          </div>
        </article>
      })}
    </div> : <div className="gold-customer-review-empty">
      <p>هنوز برای محصولات نظری ثبت نشده است.</p>
      <ActionLink to="/shop">مشاهده محصولات</ActionLink>
    </div>}
  </Container>
}
