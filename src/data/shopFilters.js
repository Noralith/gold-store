import { feeBands, genders, sortOptions } from './shopCatalog.js'

const unique = values => [...new Set(values.filter(Boolean))]
const genderIds = new Set(genders.map(item => item.id))
const sortIds = new Set(sortOptions.map(item => item.id))

export function normalizeNumber(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, char => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(char)))
    .replace(/[٠-٩]/g, char => String('٠١٢٣٤٥٦٧٨٩'.indexOf(char)))
    .replace(/[٬,\s]/g, '').replace(/٫/g, '.')
}

export function parseBound(value) {
  const text = normalizeNumber(value).trim()
  if (!text || !/^\d+(?:\.\d+)?$/.test(text)) return null
  const number = Number(text)
  return Number.isFinite(number) && number >= 0 ? number : null
}

export function normalizeText(value) {
  return normalizeNumber(String(value ?? '').replace(/\s/g, ' '))
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u064b-\u065f]/g, '')
    .replace(/\u200c/g, '').toLowerCase()
}

export function readShopFilters(params, routeSlug) {
  const categories = unique([routeSlug, ...params.getAll('category')])
  const subcategories = unique(params.getAll('subcategory').map(value =>
    value.includes(':') ? value : categories.length === 1 ? `${categories[0]}:${value}` : value,
  ))
  const groupParams = params.getAll('group')
  const groups = unique(groupParams.filter(value => genderIds.has(value)))
  const sort = params.get('sort')
  const page = Math.max(1, Math.floor(parseBound(params.get('page')) ?? 1))
  return {
    categories, subcategories, groups,
    fees: unique(params.getAll('fee')),
    collections: unique(params.getAll('collection')),
    brands: unique(params.getAll('brand')),
    priceMin: parseBound(params.get('priceMin')),
    priceMax: parseBound(params.get('priceMax')),
    weightMin: parseBound(params.get('weightMin')),
    weightMax: parseBound(params.get('weightMax')),
    inStock: params.get('inStock') === '1',
    lowWage: params.get('lowWage') === '1' || groupParams.includes('low-wage'),
    discountOnly: params.get('discount') === '1',
    q: params.get('q') ?? '',
    focusSearch: params.get('focus') === 'search',
    sort: sortIds.has(sort) ? sort : 'default',
    product: params.get('product') ?? '',
    page,
  }
}

export function serializeShopFilters(filters) {
  const params = new URLSearchParams()
  for (const [field, key] of [
    ['categories', 'category'], ['subcategories', 'subcategory'], ['groups', 'group'],
    ['fees', 'fee'], ['collections', 'collection'], ['brands', 'brand'],
  ]) {
    for (const value of filters[field]) params.append(key, value)
  }
  for (const field of ['priceMin', 'priceMax', 'weightMin', 'weightMax']) {
    if (filters[field] != null) params.set(field, String(filters[field]))
  }
  if (filters.inStock) params.set('inStock', '1')
  if (filters.lowWage) params.set('lowWage', '1')
  if (filters.discountOnly) params.set('discount', '1')
  if (filters.q.trim()) params.set('q', filters.q.trim())
  if (filters.focusSearch) params.set('focus', 'search')
  if (filters.sort !== 'default') params.set('sort', filters.sort)
  if (filters.product) params.set('product', filters.product)
  if (filters.page > 1) params.set('page', String(filters.page))
  return params
}

function within(value, min, max) {
  return (min == null || value >= min) && (max == null || value <= max)
}

function searchMatches(product, query) {
  if (!query.trim()) return true
  const content = normalizeText(product.title)
  return content.includes(normalizeText(query))
}

export function discountPercent(product) {
  return product.oldPrice > product.price
    ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
}

export function filterCatalog(catalog, filters) {
  const items = catalog.filter(product => {
    if (filters.categories.length && !filters.categories.includes(product.category)) return false
    if (filters.subcategories.length) {
      const selectedForCategory = filters.subcategories.filter(value => value.startsWith(`${product.category}:`))
      const legacy = filters.subcategories.filter(value => !value.includes(':'))
      if (selectedForCategory.length && !selectedForCategory.includes(`${product.category}:${product.subcategory}`)) return false
      if (legacy.length && !legacy.includes(product.subcategory)) return false
      if (!filters.categories.length && !selectedForCategory.length && !legacy.length) return false
    }
    if (filters.groups.length && !filters.groups.includes(product.group)) return false
    if (filters.collections.length && !filters.collections.includes(product.collection)) return false
    if (filters.brands.length && !filters.brands.includes(product.brand)) return false
    if (filters.fees.length && !feeBands.some(band => filters.fees.includes(band.id) && product.fee >= band.min && product.fee < band.max)) return false
    if (!within(product.price, filters.priceMin, filters.priceMax) || !within(product.weight, filters.weightMin, filters.weightMax)) return false
    if (filters.inStock && !product.available) return false
    if (filters.lowWage && product.fee >= 3) return false
    if (filters.discountOnly && discountPercent(product) === 0) return false
    return searchMatches(product, filters.q)
  })
  const compare = {
    newest: (a, b) => b.createdOrder - a.createdOrder,
    bestselling: (a, b) => b.sales - a.sales,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    discount: (a, b) => discountPercent(b) - discountPercent(a),
    popular: (a, b) => b.popularity - a.popularity,
  }[filters.sort]
  if (compare) items.sort(compare)
  // Home cards open the catalogue and pin the selected product first.
  if (filters.product) {
    const index = items.findIndex(item => item.id === filters.product)
    if (index > 0) items.unshift(...items.splice(index, 1))
  }
  return items
}

export function toggleValue(values, next) {
  return values.includes(next) ? values.filter(value => value !== next) : [...values, next]
}
