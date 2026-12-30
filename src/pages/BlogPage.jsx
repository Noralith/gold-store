import { useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import BlogSidebar from '../components/blog/BlogSidebar.jsx'
import BlogCard from '../components/blog/BlogCard.jsx'
import BlogPagination from '../components/blog/BlogPagination.jsx'
import ActionButton from '../components/ui/ActionButton.jsx'
import { blogImages, blogCategories, filterBlogPosts, clampBlogPage, blogPageCount, BLOG_PAGE_SIZE } from '../data/blog.js'
import { getBlogComments } from '../services/demoBlogComments.js'
import useBlogComments from '../hooks/useBlogComments.js'
import '../styles/blog.css'

export default function BlogPage() {
  const [params, setParams] = useSearchParams()
  const snapshot = useBlogComments()
  const query = params.get('q') ?? ''
  const selectedCategories = params.getAll('category').filter(id => blogCategories.some(category => category.id === id))
  const results = filterBlogPosts({ query, categories: selectedCategories })
  const page = clampBlogPage(params.get('page'), results.length)
  const pageCount = blogPageCount(results.length)
  const items = results.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE)

  function updateSearch(value) {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    next.delete('page')
    setParams(next, { replace: true })
  }
  function toggleCategory(id) {
    const next = new URLSearchParams(params)
    next.delete('category')
    const selected = selectedCategories.includes(id) ? selectedCategories.filter(item => item !== id) : [...selectedCategories, id]
    selected.forEach(item => next.append('category', item))
    next.delete('page')
    setParams(next)
  }
  function goToPage(number) {
    if (number === page) return
    const next = new URLSearchParams(params)
    if (number === 1) next.delete('page')
    else next.set('page', String(number))
    setParams(next)
    document.getElementById('blog-results')?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  return (
    <div className="blog-page">
      <PageBanner title="وبلاگ" background={blogImages.archiveBackground} illustration={blogImages.archiveJewelry} />
      <Container className="blog-main">
        <div className="blog-archive-grid">
          <BlogSidebar query={query} onSearch={updateSearch} selectedCategories={selectedCategories} onToggleCategory={toggleCategory} />
          <section id="blog-results" className="blog-results" aria-label="فهرست مقالات">
            <p className="sr-only" aria-live="polite">{results.length.toLocaleString('fa-IR')} مقاله پیدا شد.</p>
            {items.length > 0 ? items.map(post => <BlogCard key={post.slug} post={post} commentCount={getBlogComments(post.slug, snapshot).length} />) : (
              <div className="blog-empty">
                <h2>مقاله‌ای پیدا نشد.</h2>
                <p>عبارت دیگری جست‌وجو کنید یا دسته‌بندی‌ها را پاک کنید.</p>
                <ActionButton onClick={() => setParams({})}>نمایش همه مقالات</ActionButton>
              </div>
            )}
            <BlogPagination page={page} pageCount={pageCount} onChange={goToPage} />
          </section>
        </div>
      </Container>
    </div>
  )
}
