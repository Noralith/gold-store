import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import ShopFilters from '../components/shop/ShopFilters.jsx'
import ShopProductCard from '../components/shop/ShopProductCard.jsx'
import { catalog, PAGE_SIZE, shopImages, sortOptions } from '../data/shopCatalog.js'
import { filterCatalog, readShopFilters, serializeShopFilters } from '../data/shopFilters.js'
import { formatNumber } from '../utils/formatNumber.js'
import '../styles/shop.css'

function SearchForm({ initial, focus, onSearch }) {
  const [query, setQuery] = useState(initial)
  const inputRef = useRef(null)
  useEffect(() => {
    if (focus) {
      inputRef.current?.focus({ preventScroll: true })
      inputRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
  }, [focus])
  return (
    <form className="shop-global-search" role="search" onSubmit={event => { event.preventDefault(); onSearch(query) }}>
      <input ref={inputRef} type="search" list="shop-product-suggestions" value={query} onChange={event => setQuery(event.target.value)} placeholder="جستجوی محصول" aria-label="جستجوی نام محصول" />
      <datalist id="shop-product-suggestions">{[...new Set(catalog.map(item => item.title))].map(title => <option key={title} value={title} />)}</datalist>
      <button type="submit" className="shop-button">جستجو</button>
      {query && <button type="button" className="shop-search-clear" onClick={() => { setQuery(''); onSearch('') }}>پاک کردن</button>}
    </form>
  )
}

function Pagination({ page, total, onPage }) {
  if (total <= 1) return null
  const numbers = [...new Set([1, page - 1, page, page + 1, total].filter(value => value >= 1 && value <= total))].sort((a, b) => a - b)
  const entries = numbers.flatMap((number, index) => index > 0 && number - numbers[index - 1] > 1 ? [`gap-${number}`, number] : [number])
  return (
    <nav className="shop-pagination" aria-label="صفحه‌بندی محصولات">
      <button type="button" disabled={page === 1} onClick={() => onPage(page - 1)} aria-label="صفحه قبلی">‹</button>
      {entries.map(entry => typeof entry === 'string' ? <span key={entry} className="shop-page-gap">…</span> : (
        <button type="button" key={entry} aria-current={page === entry ? 'page' : undefined} onClick={() => onPage(entry)}>{formatNumber(entry)}</button>
      ))}
      <button type="button" disabled={page === total} onClick={() => onPage(page + 1)} aria-label="صفحه بعدی">›</button>
    </nav>
  )
}

export default function ShopPage() {
  const { slug } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileFilters, setMobileFilters] = useState(false)
  const resultsRef = useRef(null)
  const filters = useMemo(() => readShopFilters(new URLSearchParams(location.search), slug), [location.search, slug])
  const filtered = useMemo(() => filterCatalog(catalog, filters), [filters])
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(filters.page, totalPages)
  const products = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const selectedProduct = catalog.find(item => item.id === filters.product)

  function update(patch, keepPage = false) {
    const next = { ...filters, ...patch, page: keepPage ? patch.page ?? page : 1 }
    const query = serializeShopFilters(next).toString()
    // Normalize category routes into the shop URL when a filter is changed.
    navigate({ pathname: '/shop', search: query ? `?${query}` : '' })
  }
  function clear() { navigate('/shop') }
  function changePage(next) {
    update({ page: next }, true)
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' }))
  }

  return (
    <div className="shop-page">
      <PageBanner title="فروشگاه" background={shopImages.banner} illustration={shopImages.illustration} illustrationAlt="زیورآلات طلا" />
      <Container className="shop-main">
        <button type="button" className="shop-button shop-mobile-filter-button" aria-expanded={mobileFilters} onClick={() => setMobileFilters(v => !v)}>{mobileFilters ? 'بستن فیلترها' : 'نمایش فیلترها'}</button>
        <div className="shop-layout">
          <ShopFilters filters={filters} onChange={update} onClear={clear} open={mobileFilters} />
          <section className="shop-results" ref={resultsRef} aria-label="محصولات فروشگاه">
            <div className="shop-toolbar">
              <p aria-live="polite">{formatNumber(filtered.length)} محصول <span>صفحه {formatNumber(page)} از {formatNumber(totalPages)}</span></p>
              <select value={filters.sort} aria-label="مرتب‌سازی محصولات" onChange={event => update({ sort: event.target.value })}>
                {sortOptions.map(option => <option key={option.id} value={option.id}>{option.title}</option>)}
              </select>
            </div>
            {(filters.focusSearch || filters.q) && <SearchForm key={filters.q} initial={filters.q} focus={filters.focusSearch} onSearch={q => update({ q, focusSearch: true })} />}
            {selectedProduct && <div className="shop-selected-note"><span>محصول انتخاب‌شده: {selectedProduct.title}</span><button type="button" onClick={() => update({ product: '' })}>×</button></div>}
            {products.length ? (
              <>
                <div className="shop-product-grid">
                  {products.map(product => <ShopProductCard key={product.id} product={product} selected={product.id === filters.product} />)}
                </div>
                <Pagination page={page} total={totalPages} onPage={changePage} />
              </>
            ) : (
              <div className="shop-empty-state" role="status">
                <h2>محصولی پیدا نشد</h2>
                <p>فیلترها را تغییر دهید تا محصولات دیگری نمایش داده شوند.</p>
                <button type="button" className="shop-button" onClick={clear}>حذف فیلترها</button>
              </div>
            )}
            <p className="shop-demo-note">محصولات، قیمت‌ها، موجودی، برندها و مشخصات این صفحه داده‌های نمونه‌اند.</p>
          </section>
        </div>
      </Container>
    </div>
  )
}

