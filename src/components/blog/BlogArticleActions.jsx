import { useState } from 'react'
import { Link } from 'react-router-dom'
import Chevron from '../ui/Chevron.jsx'
import BlogIcon from './BlogIcon.jsx'
import { blogPosts, blogCategoryTitle } from '../../data/blog.js'

export default function BlogArticleActions({ post }) {
  const [shareStatus, setShareStatus] = useState('')
  const [showUrl, setShowUrl] = useState(false)
  const index = blogPosts.findIndex(item => item.slug === post.slug)
  const previous = blogPosts[index - 1]
  const next = blogPosts[index + 1]

  async function share() {
    const url = window.location.href
    setShareStatus('')
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, url })
        return
      }
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable')
      await navigator.clipboard.writeText(url)
      setShareStatus('لینک مقاله کپی شد.')
    } catch (error) {
      if (error?.name === 'AbortError') return
      setShowUrl(true)
      setShareStatus('لینک مقاله را از کادر زیر کپی کنید.')
    }
  }

  return (
    <>
      <div className="blog-tag-share">
        <div className="blog-tags"><BlogIcon name="tag"/><span>تگ‌ها:</span>
          {post.categories.map(id => <Link key={id} to={`/blog?category=${id}`}>{blogCategoryTitle(id)}</Link>)}
        </div>
        <button type="button" className="blog-share" onClick={share}><BlogIcon name="share"/>اشتراک‌گذاری این مقاله</button>
      </div>
      {showUrl && <input className="blog-share-url" aria-label="لینک مقاله برای کپی" dir="ltr" readOnly value={window.location.href} onFocus={event => event.target.select()} />}
      <p className="blog-share-status" role="status">{shareStatus}</p>
      <nav className="blog-article-navigation" aria-label="مقاله قبلی و بعدی">
        {previous ? <Link to={`/blog/${previous.slug}`}>
          <span><Chevron direction="right"/>پست قبلی</span><strong>{previous.title}</strong>
        </Link> : <span className="blog-nav-unavailable"><Chevron direction="right"/>پست قبلی</span>}
        {next ? <Link to={`/blog/${next.slug}`}>
          <span>پست بعدی<Chevron direction="left"/></span><strong>{next.title}</strong>
        </Link> : <span className="blog-nav-unavailable">پست بعدی<Chevron direction="left"/></span>}
      </nav>
    </>
  )
}
