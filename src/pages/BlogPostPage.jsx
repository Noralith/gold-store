import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import BlogSidebar from '../components/blog/BlogSidebar.jsx'
import BlogMeta from '../components/blog/BlogMeta.jsx'
import BlogArticleActions from '../components/blog/BlogArticleActions.jsx'
import BlogCommentForm from '../components/blog/BlogCommentForm.jsx'
import { blogImages, getBlogPost } from '../data/blog.js'
import { getBlogComments } from '../services/demoBlogComments.js'
import useBlogComments from '../hooks/useBlogComments.js'
import '../styles/blog.css'

function BlogPost({ post }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const snapshot = useBlogComments()
  const comments = getBlogComments(post.slug, snapshot)
  function search() {
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    navigate({ pathname: '/blog', search: params.toString() })
  }

  return (
    <div className="blog-page blog-detail-page">
      <PageBanner title={post.title} background={blogImages.detailBackground} illustration={blogImages.detailJewelry}>
        <BlogMeta post={post} count={comments.length} detail />
      </PageBanner>
      <Container className="blog-main blog-detail-main">
        <div className="blog-detail-grid">
          <article className="blog-article">
            <p>{post.intro}</p>
            {post.sections.map((section, index) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
                {index === 0 && <img className="blog-article-photo" src={blogImages.content}
                  width="744" height="400" alt="زیورآلات ظریف طلایی و مرواریدی روی دست" />}
              </section>
            ))}
            {post.link && <ActionLink to={post.link.to} className="blog-action">{post.link.label}</ActionLink>}
          </article>
          <BlogSidebar query={query} onSearch={setQuery} onSearchSubmit={search} currentSlug={post.slug} />
        </div>
        <BlogArticleActions post={post} />
        <BlogCommentForm slug={post.slug} comments={comments} />
      </Container>
    </div>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getBlogPost(slug)
  if (!post) return (
    <Container className="blog-main">
      <div className="blog-empty">
        <h1>مقاله پیدا نشد.</h1>
        <ActionLink to="/blog">بازگشت به وبلاگ</ActionLink>
      </div>
    </Container>
  )
  return <BlogPost key={post.slug} post={post} />
}
