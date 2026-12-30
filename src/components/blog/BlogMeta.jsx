import { Link } from 'react-router-dom'
import BlogIcon from './BlogIcon.jsx'
import { blogCategoryTitle } from '../../data/blog.js'

export default function BlogMeta({ post, count, detail = false }) {
  return (
    <div className="blog-meta">
      <div className="blog-meta-category">
        <BlogIcon name="category"/>
        <span>دسته‌بندی:</span>
        {post.categories.map((id, i) => <span key={id}>{i > 0 && '، '}<Link to={`/blog?category=${id}`}>{blogCategoryTitle(id)}</Link></span>)}
      </div>
      <div className="blog-meta-row">
        {detail && <span><BlogIcon name="user"/>نویسنده: {post.author}</span>}
        {!detail && <span><BlogIcon name="comment"/>{count.toLocaleString('fa-IR')}</span>}
        <span><BlogIcon name="date"/>{detail && 'تاریخ انتشار: '}{post.date}</span>
        {detail
          ? <span><BlogIcon name="comment"/>تعداد کامنت: {count.toLocaleString('fa-IR')}</span>
          : <span><BlogIcon name="user"/>{post.author}</span>}
      </div>
    </div>
  )
}
