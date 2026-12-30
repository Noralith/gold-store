import { products as homeProducts, categories as homeCategories } from './home.js'
import { megaMenuTabs } from './megaMenu.js'

const asset = name => `${import.meta.env.BASE_URL}assets/images/figma-shop/${name}.svg`
export const shopImages = {
  banner: asset('banner-background'),
  illustration: asset('banner-jewelry'),
}

export const genders = [
  { id: 'women', title: 'زنانه' },
  { id: 'men', title: 'مردانه' },
  { id: 'kids', title: 'بچگانه' },
]

export const collections = [
  { id: 'akila', title: 'آکیلا' }, { id: 'my-name', title: 'اسم من' },
  { id: 'numbers', title: 'اعداد' }, { id: 'elisa', title: 'الیسا' },
  { id: 'rim-gold', title: 'ریم گلد' },
]

export const brands = [
  { id: 'omega', title: 'امگا' }, { id: 'bulgari', title: 'بولگاری' },
  { id: 'pave', title: 'پاوه' }, { id: 'prada', title: 'پرادا' },
  { id: 'piaget', title: 'پیاژه' },
]

export const feeBands = [
  { id: 'lt3', title: 'کم‌تر از ۳٪', min: 0, max: 3 },
  { id: '3-6', title: '۳٪ تا ۶٪', min: 3, max: 6 },
  { id: '6-9', title: '۶٪ تا ۹٪', min: 6, max: 9 },
  { id: '9-12', title: '۹٪ تا ۱۲٪', min: 9, max: 12 },
  { id: 'gte12', title: '۱۲٪ و بیشتر', min: 12, max: Infinity },
]

export const sortOptions = [
  { id: 'default', title: 'ترتیب بر اساس' },
  { id: 'newest', title: 'جدیدترین محصولات' },
  { id: 'bestselling', title: 'پرفروش‌ترین محصولات' },
  { id: 'price-asc', title: 'ارزان‌ترین' },
  { id: 'price-desc', title: 'گران‌ترین' },
  { id: 'discount', title: 'بیشترین تخفیف' },
  { id: 'popular', title: 'محبوب‌ترین' },
]

// Preserve the category slugs already used by the home cards and mega menu.
const categoryMap = new Map(homeCategories.map(item => [item.slug, { id: item.slug, title: item.title, items: [] }]))
for (const tab of megaMenuTabs) {
  for (const column of [...tab.columns, ...(tab.extra ?? [])]) {
    const group = categoryMap.get(column.slug) ?? { id: column.slug, title: column.title, items: [] }
    for (const item of column.items) {
      if (!group.items.some(old => old.id === item.subcategory)) {
        group.items.push({ id: item.subcategory, title: item.label })
      }
    }
    categoryMap.set(column.slug, group)
  }
}
export const shopCategories = [...categoryMap.values()]

const photoFor = {
  earrings: asset('earrings'),
  bracelet: asset('bracelet'),
  ring: asset('ring'),
  necklace: `${import.meta.env.BASE_URL}assets/images/figma-home/discount-necklace.svg`,
  'necklace-set': `${import.meta.env.BASE_URL}assets/images/figma-home/category-necklace-set.svg`,
}
const priceSamples = [4600000, 7800000, 12800000, 18500000, 32500000, 49000000, 72000000, 105000000, 132000000]
let nextIndex = 0

function demoProduct({ id, title, category, subcategory = null, group = 'women', price, src, oldPrice, available = true, fee, weight }) {
  const index = nextIndex++
  return {
    id, title, category, subcategory, group,
    price: price ?? priceSamples[index % priceSamples.length],
    oldPrice: oldPrice ?? null,
    src: src === undefined ? photoFor[category] ?? null : src,
    available, fee: fee ?? [2, 4.5, 7.5, 10.5, 14][index % 5],
    weight: weight ?? [0.7, 1.8, 3.2, 5.5, 7.4, 11.6, 14.2][index % 7],
    collection: collections[index % collections.length].id,
    brand: brands[(index + 2) % brands.length].id,
    rating: null, reviewCount: 0, sales: (index * 17) % 70,
    popularity: (index * 23) % 91, createdOrder: index,
  }
}

function homeItem(id, category, subcategory, override = {}) {
  const item = homeProducts.find(product => product.id === id)
  if (!item) throw new Error(`Missing home product: ${id}`)
  return demoProduct({
    ...item, category, subcategory, src: photoFor[category] ?? item.src, ...override,
  })
}

// The initial nine cards follow the three photo rows in the shop design.
// Its separate unavailable-card example is represented by the third card.
const firstPage = [
  homeItem('sample-earrings', 'earrings', 'hoop'),
  homeItem('sample-earrings-2', 'earrings', 'hoop'),
  demoProduct({ id: 'shop-earrings-unavailable', title: 'گوشواره حلقه‌ای طلا', category: 'earrings', subcategory: 'hoop', price: 4600000, available: false }),
  homeItem('sample-bracelet', 'bracelet', 'chain'),
  homeItem('sample-bracelet-2', 'bracelet', 'cartier'),
  demoProduct({ id: 'shop-bracelet-3', title: 'دستبند زنجیری طلا', category: 'bracelet', subcategory: 'chain', price: 4600000 }),
  homeItem('sample-ring', 'ring', 'gemstone'),
  homeItem('sample-ring-3', 'ring', 'gemstone'),
  demoProduct({ id: 'shop-ring-3', title: 'انگشتر نگین‌دار طلا', category: 'ring', subcategory: 'gemstone', price: 4600000 }),
]

const additionalHome = [
  homeItem('sample-ring-2', 'ring', 'simple', { src: homeProducts.find(p => p.id === 'sample-ring-2').src }),
  homeItem('sample-necklace', 'necklace', 'pendant'),
]

// Populate the planned navigation groups with explicitly demo-only entries.
// A generic category photo may be reused; when none is available, show an
// honest empty-photo placeholder instead of mismatching jewellery imagery.
const extraProducts = []
for (const tab of megaMenuTabs) {
  if (!genders.some(gender => gender.id === tab.id)) continue
  for (const column of [...tab.columns, ...(tab.extra ?? [])]) {
    const items = column.items.length ? column.items : [{ label: column.title, subcategory: null }]
    for (const item of items) {
      const index = nextIndex
      extraProducts.push(demoProduct({
        id: `demo-${tab.id}-${column.slug}-${item.subcategory ?? 'all'}`,
        title: `${item.label} طلا`,
        category: column.slug, subcategory: item.subcategory, group: tab.id,
        available: index % 13 !== 0,
        oldPrice: index % 4 === 0 ? Math.round(priceSamples[index % priceSamples.length] * 1.12) : null,
      }))
    }
  }
}
// Ensure every low-fee tab category has an available demo item.
for (const column of megaMenuTabs.find(tab => tab.id === 'low-wage').columns) {
  extraProducts.push(demoProduct({
    id: `demo-low-wage-${column.slug}`,
    title: `${column.title} طلا کم اجرت`, category: column.slug, fee: 2,
    available: true,
  }))
}

export const catalog = [...firstPage, ...additionalHome, ...extraProducts]
export const PAGE_SIZE = 9
export const PRICE_LIMIT = Math.max(...catalog.map(item => item.price), 150000000)
export const WEIGHT_LIMIT = Math.max(...catalog.map(item => item.weight), 20)
