import { useState } from 'react'
import { Link } from 'react-router-dom'
import Chevron from '../ui/Chevron.jsx'
import BlogIcon from './BlogIcon.jsx'
import { blogCategories, blogPosts } from '../../data/blog.js'

function SidebarPanel({ id, title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <section className="blog-sidebar-panel">
      <h2>
        <button type="button" className="blog-sidebar-title" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
          {title}
          <span className="blog-small-chevron"><Chevron direction={open ? 'up' : 'down'} /></span>
        </button>
      </h2>
      <div id={id} hidden={!open}>{children}</div>
    </section>
  )
}

export default function BlogSidebar({ query, onSearch, onSearchSubmit, selectedCategories, onToggleCategory, currentSlug }) {
  const latest = blogPosts.filter(post => post.slug !== currentSlug).slice(0, 4)
  return (
    <aside className="blog-sidebar" aria-label="جست‌وجو و مقالات وبلاگ">
      <form className="blog-search-box" role="search" onSubmit={event => { event.preventDefault(); onSearchSubmit?.() }}>
        <div className="blog-search-field">
          <button type="submit" className="blog-icon-button" aria-label="جست‌وجوی مقاله"><BlogIcon name="search" /></button>
          <input value={query} onChange={event => onSearch(event.target.value)} placeholder="جست و جو" aria-label="جست‌وجوی مقاله" maxLength={100} />
          <button type="button" className="blog-icon-button" aria-label="پاک کردن جست‌وجو" onClick={() => onSearch('')}><BlogIcon name="close"/></button>
        </div>
      </form>
      {selectedCategories && (
        <SidebarPanel id="blog-categories" title="دسته‌بندی">
          <div className="blog-category-list">
            {blogCategories.map(({ id, title }) => (
              <label key={id} className="blog-category-option">
                <input type="checkbox" checked={selectedCategories.includes(id)} onChange={() => onToggleCategory(id)} />
                <span>{title}</span>
              </label>
            ))}
          </div>
        </SidebarPanel>
      )}
      <SidebarPanel id="blog-latest" title="آخرین مقالات">
        <ul className="blog-latest-list">
          {latest.map(post => <li key={post.slug}><Link to={`/blog/${post.slug}`}>{post.title}</Link></li>)}
        </ul>
      </SidebarPanel>
    </aside>
  )
}
