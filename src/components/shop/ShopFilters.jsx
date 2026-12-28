import { useState } from 'react'
import { brands, collections, feeBands, genders, PRICE_LIMIT, shopCategories, WEIGHT_LIMIT } from '../../data/shopCatalog.js'
import { normalizeNumber, normalizeText, parseBound, toggleValue } from '../../data/shopFilters.js'

function Chevron() {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
}

function FilterSection({ title, children }) {
  return (
    <details className="shop-filter-section" open>
      <summary>
        <span>{title}</span>
        <span className="shop-filter-chevron"><Chevron /></span>
      </summary>
      <div className="shop-filter-content">{children}</div>
    </details>
  )
}

function LocalSearch({ value, onChange, label }) {
  return (
    <div className="shop-filter-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>
      <input type="search" value={value} onChange={event => onChange(event.target.value)} placeholder="جست و جو" aria-label={label} />
      {value && <button type="button" onClick={() => onChange('')} aria-label="پاک کردن جستجو">×</button>}
    </div>
  )
}

function Check({ checked, onChange, children }) {
  return (
    <label className="shop-filter-check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{children}</span>
    </label>
  )
}

function OptionsFilter({ options, selected, onToggle, searchable = false, label }) {
  const [query, setQuery] = useState('')
  const visible = options.filter(item => normalizeText(item.title).includes(normalizeText(query)))
  return (
    <>
      {searchable && <LocalSearch value={query} onChange={setQuery} label={`جستجوی ${label}`} />}
      <div className={searchable ? 'shop-filter-scroll' : ''}>
        {visible.map(item => <Check key={item.id} checked={selected.includes(item.id)} onChange={() => onToggle(item.id)}>{item.title}</Check>)}
        {!visible.length && <p className="shop-filter-empty">موردی پیدا نشد.</p>}
      </div>
    </>
  )
}

const preferredOrder = ['necklace', 'ring', 'earrings', 'bracelet', 'chain']
const orderedCategories = [...shopCategories].sort((a, b) => {
  const rank = item => preferredOrder.includes(item.id) ? preferredOrder.indexOf(item.id) : 99
  return rank(a) - rank(b)
})

function CategoryFilter({ filters, onChange }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(() => new Set(['necklace', 'ring', ...filters.categories]))
  const normalized = normalizeText(query)
  const visible = orderedCategories.filter(category =>
    normalizeText(category.title).includes(normalized) || category.items.some(item => normalizeText(item.title).includes(normalized)),
  )
  function toggleCategory(id) {
    const categories = toggleValue(filters.categories, id)
    const subcategories = categories.includes(id)
      ? filters.subcategories : filters.subcategories.filter(value => !value.startsWith(`${id}:`))
    onChange({ categories, subcategories })
  }
  function toggleSubcategory(category, item) {
    const subcategories = toggleValue(filters.subcategories, `${category}:${item}`)
    const categories = filters.categories.includes(category) ? filters.categories : [...filters.categories, category]
    onChange({ categories, subcategories })
  }
  function toggleExpanded(id) {
    setExpanded(old => {
      const next = new Set(old)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  return (
    <>
      <LocalSearch value={query} onChange={setQuery} label="جستجوی دسته‌بندی" />
      <div className="shop-filter-scroll shop-category-scroll">
        {visible.map(category => {
          const open = expanded.has(category.id) || Boolean(query)
          const items = category.items.filter(item => !normalized || normalizeText(item.title).includes(normalized) || normalizeText(category.title).includes(normalized))
          return (
            <div key={category.id}>
              <div className="shop-category-row">
                <Check checked={filters.categories.includes(category.id)} onChange={() => toggleCategory(category.id)}>{category.title}</Check>
                {category.items.length > 0 && <button type="button" aria-label={`${open ? 'بستن' : 'باز کردن'} زیرمجموعه‌های ${category.title}`} aria-expanded={open} onClick={() => toggleExpanded(category.id)}><Chevron /></button>}
              </div>
              {open && <div className="shop-subcategories">{items.map(item => (
                <Check key={item.id} checked={filters.subcategories.includes(`${category.id}:${item.id}`)} onChange={() => toggleSubcategory(category.id, item.id)}>{item.title}</Check>
              ))}</div>}
            </div>
          )
        })}
        {!visible.length && <p className="shop-filter-empty">دسته‌ای پیدا نشد.</p>}
      </div>
    </>
  )
}

function RangeFilter({ min, max, limit, step, unit, onApply, label }) {
  const [lower, setLower] = useState(min == null ? '' : String(min))
  const [upper, setUpper] = useState(max == null ? '' : String(max))
  const [error, setError] = useState('')
  const low = Math.min(parseBound(lower) ?? 0, limit)
  const high = Math.min(parseBound(upper) ?? limit, limit)
  function apply(event) {
    event.preventDefault()
    const parsedMin = parseBound(lower)
    const parsedMax = parseBound(upper)
    if ((lower.trim() && parsedMin == null) || (upper.trim() && parsedMax == null) || (parsedMin != null && parsedMax != null && parsedMin > parsedMax)) {
      setError('بازه واردشده معتبر نیست.')
      return
    }
    setError('')
    onApply(parsedMin, parsedMax)
  }
  return (
    <form className="shop-range" onSubmit={apply}>
      <label className="shop-range-row"><span>از</span><input type="text" inputMode={unit === 'گرم' ? 'decimal' : 'numeric'} value={lower} onChange={event => setLower(event.target.value)} aria-label={`حداقل ${label}`} /><span>{unit}</span></label>
      <label className="shop-range-row"><span>تا</span><input type="text" inputMode={unit === 'گرم' ? 'decimal' : 'numeric'} value={upper} onChange={event => setUpper(event.target.value)} aria-label={`حداکثر ${label}`} /><span>{unit}</span></label>
      <div className="shop-range-track" dir="ltr">
        <div className="shop-range-line" />
        <div className="shop-range-active" style={{ left: `${Math.min(low, high) / limit * 100}%`, right: `${100 - Math.max(low, high) / limit * 100}%` }} />
        <input type="range" min="0" max={limit} step={step} value={low} aria-label={`اسلایدر حداقل ${label}`} onChange={event => setLower(String(Math.min(Number(normalizeNumber(event.target.value)), high)))} />
        <input type="range" min="0" max={limit} step={step} value={high} aria-label={`اسلایدر حداکثر ${label}`} onChange={event => setUpper(String(Math.max(Number(normalizeNumber(event.target.value)), low)))} />
      </div>
      <div className="shop-range-labels"><span>بیشترین</span><span>کم‌ترین</span></div>
      {error && <p role="alert" className="shop-filter-empty">{error}</p>}
      <button type="submit" className="shop-button shop-apply">اعمال فیلتر</button>
    </form>
  )
}

function Toggle({ checked, onChange, label }) {
  return (
    <label className="shop-toggle">
      <span>{label}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} />
      <span aria-hidden="true" className="shop-toggle-track"><span /></span>
    </label>
  )
}

export default function ShopFilters({ filters, onChange, onClear, open }) {
  const select = (field, id) => onChange({ [field]: toggleValue(filters[field], id) })
  return (
    <aside className={`shop-filters ${open ? 'shop-filters-open' : ''}`} aria-label="فیلترهای فروشگاه">
      <div className="shop-filter-top"><h2>فیلترها</h2><button type="button" onClick={onClear} className="shop-button shop-apply">حذف فیلتر</button></div>
      <FilterSection title="دسته‌بندی"><CategoryFilter filters={filters} onChange={onChange} /></FilterSection>
      <FilterSection title="جنسیت"><OptionsFilter options={genders} selected={filters.groups} onToggle={id => select('groups', id)} /></FilterSection>
      <FilterSection title="وزن">
        <RangeFilter key={`w-${filters.weightMin}-${filters.weightMax}`} min={filters.weightMin} max={filters.weightMax} limit={WEIGHT_LIMIT} step={0.1} unit="گرم" label="وزن" onApply={(weightMin, weightMax) => onChange({ weightMin, weightMax })} />
      </FilterSection>
      <FilterSection title="قیمت">
        <RangeFilter key={`p-${filters.priceMin}-${filters.priceMax}`} min={filters.priceMin} max={filters.priceMax} limit={PRICE_LIMIT} step={100000} unit="تومان" label="قیمت" onApply={(priceMin, priceMax) => onChange({ priceMin, priceMax })} />
      </FilterSection>
      <FilterSection title="اجرت ساخت"><OptionsFilter options={feeBands} selected={filters.fees} onToggle={id => select('fees', id)} /></FilterSection>
      <FilterSection title="کالکشن"><OptionsFilter options={collections} selected={filters.collections} onToggle={id => select('collections', id)} searchable label="کالکشن" /></FilterSection>
      <FilterSection title="برند"><OptionsFilter options={brands} selected={filters.brands} onToggle={id => select('brands', id)} searchable label="برند" /></FilterSection>
      <Toggle label="فقط کالاهای موجود" checked={filters.inStock} onChange={() => onChange({ inStock: !filters.inStock })} />
      <Toggle label="فقط کالاهای کم اجرت" checked={filters.lowWage} onChange={() => onChange({ lowWage: !filters.lowWage })} />
      <Toggle label="محصولات دارای تخفیف" checked={filters.discountOnly} onChange={() => onChange({ discountOnly: !filters.discountOnly })} />
    </aside>
  )
}
