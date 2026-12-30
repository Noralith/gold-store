import { Link } from 'react-router-dom'
import Container from '../layout/Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import ReviewPreview from '../product/ReviewPreview.jsx'
import useReviewEntries from '../../hooks/useReviewEntries.js'
import '../../styles/home-reviews.css'

export default function Testimonials() {
  const entries = useReviewEntries().slice(0,4)

  return (
    <section className="py-8">
      <Container>
        <SectionHeading title="نظرات مشتریان" href="/reviews"/>
        {entries.length ? <div className="gold-home-reviews">
          {entries.map(({ review, product }) => (
            <Link key={review.id} className="gold-home-review" to={'/product/' + encodeURIComponent(product.id) + '/reviews'}>
              <div className="gold-home-review-image">
                {product.src ? <img src={product.src} alt={product.title} loading="lazy"/> : <span>تصویر موجود نیست</span>}
              </div>
              <div className="gold-home-review-copy">
                <h3>{product.title}</h3>
                <ReviewPreview review={review} compact/>
                <span className="gold-home-review-link">مشاهده محصول و نظرات</span>
              </div>
            </Link>
          ))}
        </div> : <p className="text-sm">هنوز نظری ثبت نشده است.</p>}
      </Container>
    </section>
  )
}
