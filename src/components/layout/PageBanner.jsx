import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import '../../styles/page-banner.css'

export default function PageBanner({ title, background, illustration, illustrationAlt = '' }) {
  return (
    <Container className="pt-6 sm:pt-8">
      <section className="page-banner" aria-labelledby="page-banner-title">
        <div className="page-banner-background">
          <img src={background} alt="" className="page-banner-bg-image" />
          <div className="page-banner-copy">
            <h1 id="page-banner-title">{title}</h1>
            <nav aria-label="مسیر صفحه" className="page-banner-breadcrumb">
              <Link to="/">خانه</Link>
              <span aria-hidden="true">‹</span>
              <span aria-current="page">{title}</span>
            </nav>
          </div>
        </div>
        {illustration && <img src={illustration} alt={illustrationAlt} className="page-banner-illustration" />}
      </section>
    </Container>
  )
}
