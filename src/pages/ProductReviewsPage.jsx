import { Link, useParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import ProductReviews from '../components/product/ProductReviews.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import { findProduct } from '../data/productDetail.js'
import '../styles/product.css'
import '../styles/product-reviews-page.css'

export default function ProductReviewsPage() {
  const {slug} = useParams()
  const product = findProduct(slug)
  if (!product) return <Container className="pd-missing"><h1>محصول پیدا نشد</h1><ActionLink to="/shop">بازگشت به فروشگاه</ActionLink></Container>
  return <Container className="gold-product-review-page">
    <Link to={'/product/' + encodeURIComponent(product.id)} className="gold-product-review-back">بازگشت به صفحه محصول</Link>
    <h1>نظرات درباره {product.title}</h1>
    <div className="gold-product-review-columns">
      <article className="gold-product-review-summary">
        <Link to={'/product/' + encodeURIComponent(product.id)} className="gold-product-review-photo">
          {product.src ? <img src={product.src} alt={product.title}/> : <span>تصویر موجود نیست</span>}
        </Link>
        <h2>{product.title}</h2>
        <p>{product.price.toLocaleString('fa-IR')} تومان (نمونه)</p>
        <ActionLink to={'/product/' + encodeURIComponent(product.id)}>مشاهده محصول</ActionLink>
      </article>
      <div className="gold-product-review-list"><ProductReviews key={product.id} productId={product.id}/></div>
    </div>
  </Container>
}
