import Hero from '../components/home/Hero.jsx'
import Benefits from '../components/home/Benefits.jsx'
import Categories from '../components/home/Categories.jsx'
import ProductSection from '../components/home/ProductSection.jsx'
import FeaturedCollections from '../components/home/FeaturedCollections.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import BlogPreview from '../components/home/BlogPreview.jsx'
import BrandIntroduction from '../components/home/BrandIntroduction.jsx'
import useHomeSectionMotion from '../hooks/useHomeSectionMotion.js'
import '../styles/home-motion.css'

export default function HomePage() {
  const rootRef = useHomeSectionMotion()
  return (
    <div ref={rootRef} className="gold-home-flow">
      <Hero />
      <Benefits />
      <Categories />
      <ProductSection title="محصولات دارای تخفیف" variant="discount" />
      <ProductSection title="جدیدترین‌ها" variant="new" />
      <FeaturedCollections />
      <Testimonials />
      <BlogPreview />
      <BrandIntroduction />
    </div>
  )
}
