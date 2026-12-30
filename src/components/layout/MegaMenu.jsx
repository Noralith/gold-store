import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { categoryHref, megaMenuTabs } from '../../data/megaMenu.js'
import '../../styles/mega-menu.css'

function CategoryLink({ to, children, onNavigate, className = '' }) {
  return (
    <Link to={to} onClick={onNavigate} className={`mega-category-link ${className}`}>
      <span className="mega-dot" aria-hidden="true" />
      <span>{children}</span>
    </Link>
  )
}

export default function MegaMenu({ id, onNavigate }) {
  const contentRef = useRef(null)
  const [activeId, setActiveId] = useState(megaMenuTabs[0].id)
  const active = megaMenuTabs.find(tab => tab.id === activeId) ?? megaMenuTabs[0]

  return (
    <div id={id} className="mega-menu" aria-label="دسته‌بندی محصولات">
      <div className="mega-sidebar" role="group" aria-label="گروه‌های محصولات">
        {megaMenuTabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={tab.id === activeId}
            onClick={() => { setActiveId(tab.id); contentRef.current?.scrollTo({ top: 0, behavior: 'instant' }) }}
            className={`mega-tab ${tab.id === activeId ? 'mega-tab-active' : ''}`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <nav ref={contentRef} className="mega-content" aria-label={`محصولات ${active.title}`}>
        <div className="mega-columns">
          {active.columns.map((column, index) => (
            <div className="mega-column" key={column.slug}>
              <CategoryLink to={categoryHref(active.id, column.slug)} onNavigate={onNavigate} className="mega-heading">
                {column.title} <span className="mega-view-all">(مشاهده همه)</span>
              </CategoryLink>
              <ul className="mega-items">
                {column.items.map(item => (
                  <li key={item.subcategory}>
                    <CategoryLink to={categoryHref(active.id, column.slug, item.subcategory)} onNavigate={onNavigate}>
                      {item.label}
                    </CategoryLink>
                  </li>
                ))}
              </ul>
              {index === 0 && active.extra && (
                <ul className="mega-extra">
                  {active.extra.map(item => (
                    <li key={item.slug}>
                      <CategoryLink to={categoryHref(active.id, item.slug)} onNavigate={onNavigate} className="mega-heading">
                        {item.title}
                      </CategoryLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}
