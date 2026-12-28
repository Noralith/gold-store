import Hero from '../components/home/Hero.jsx'
import Benefits from '../components/home/Benefits.jsx'
import Categories from '../components/home/Categories.jsx'
import ProductSection from '../components/home/ProductSection.jsx'
import FeaturedCollections from '../components/home/FeaturedCollections.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import BlogPreview from '../components/home/BlogPreview.jsx'
import BrandIntroduction from '../components/home/BrandIntroduction.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <Categories />
      <ProductSection title="محصولات دارای تخفیف" variant="discount" />
      <ProductSection title="جدیدترین‌ها" variant="new" />
      <FeaturedCollections />
      <Testimonials />
      <BlogPreview />
      <BrandIntroduction />
    </>
  )
}
