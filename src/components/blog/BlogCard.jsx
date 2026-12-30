import { Link } from 'react-router-dom'
import ActionLink from '../ui/ActionLink.jsx'
import BlogMeta from './BlogMeta.jsx'

export default function BlogCard({ post, commentCount }) {
  const to = `/blog/${post.slug}`
  return (
    <article className="blog-card">
      <Link to={to} className="blog-card-image" aria-label={post.title}>
        <img src={post.image} alt="" loading="lazy" width="250" height="250" />
      </Link>
      <div className="blog-card-copy">
        <h2 className="blog-card-title"><Link to={to}>{post.title}</Link></h2>
        <BlogMeta post={post} count={commentCount} />
        <p className="blog-card-excerpt">{post.intro}</p>
        <ActionLink to={to} size="compact" className="blog-action">ادامه مطلب</ActionLink>
      </div>
    </article>
  )
}
