import { DEMO_PROFILE_ID } from '../services/profilePhoto.js'

const image = name => `/assets/images/figma-home/${name}.svg`

export const benefits = [
  { icon: 'receipt', title: 'فاکتور رسمی' },
  { icon: 'truck', title: 'ارسال امن با بیمه' },
  { icon: 'shield', title: 'ضمانت طلای ۱۸ عیار' },
  { icon: 'eye', title: 'ارائه اطلاعات دقیق و شفاف' },
]

export const categories = [
  ['گردنبند', 'necklace'],
  ['ست و نیم‌ست', 'necklace-set'],
  ['انگشتر', 'ring'],
  ['گوشواره', 'earrings'],
  ['دستبند', 'bracelet'],
  ['آویز و پلاک', 'pendant'],
  ['النگو', 'bangle'],
  ['پابند', 'anklet'],
  ['اکسسوری', 'accessory'],
  ['زنجیر', 'chain'],
].map(([title, slug]) => ({ title, slug, src: image(`category-${slug}`) }))

// Demo prices and titles only; photographs come directly from the supplied Figma export.
export const discountProducts = [
  { id: 'sample-earrings', title: 'گوشواره حلقه‌ای طلا', price: 4600000, oldPrice: 5000000, src: image('discount-earrings'), rating: null },
  { id: 'sample-ring', title: 'انگشتر نگین‌دار طلا', price: 4600000, oldPrice: 5000000, src: image('discount-ring'), rating: null },
  { id: 'sample-necklace', title: 'گردنبند طلا', price: 4600000, oldPrice: 5000000, src: image('discount-necklace'), rating: null },
  { id: 'sample-bracelet', title: 'دستبند زنجیری طلا', price: 4600000, oldPrice: 5000000, src: image('discount-bracelet'), rating: null },
]
export const newProducts = [
  { id: 'sample-ring-2', title: 'حلقه طلا', price: 4600000, src: image('new-band'), rating: null },
  { id: 'sample-ring-3', title: 'انگشتر نگین‌دار طلا', price: 4600000, src: image('new-ring'), rating: null },
  { id: 'sample-bracelet-2', title: 'دستبند طلا', price: 4600000, src: image('new-bracelet'), rating: null },
  { id: 'sample-earrings-2', title: 'گوشواره طلا', price: 4600000, src: image('new-earrings'), rating: null },
]
export const products = [...discountProducts, ...newProducts]

export const collections = [
  { title: 'کم‌تر از ۳۰ میلیون', query: 'priceMax=30000000', src: image('price-under-30') },
  { title: '۳۰ تا ۶۰ میلیون', query: 'priceMin=30000000&priceMax=60000000', src: image('price-30-60') },
  { title: '۶۰ تا ۱۰۰ میلیون', query: 'priceMin=60000000&priceMax=100000000', src: image('price-60-100') },
  { title: 'بالای ۱۰۰ میلیون', query: 'priceMin=100000000', src: image('price-over-100') },
  { title: 'کم‌تر از ۱ گرم', query: 'weightMax=1', src: image('weight-under-1') },
  { title: '۱ تا ۵ گرم', query: 'weightMin=1&weightMax=5', src: image('weight-1-5') },
  { title: '۵ تا ۱۰ گرم', query: 'weightMin=5&weightMax=10', src: image('weight-5-10') },
  { title: 'بیش‌تر از ۱۰ گرم', query: 'weightMin=10', src: image('weight-over-10') },
]

export const testimonials = [
  { id: 'home-review-1', authorId: DEMO_PROFILE_ID, name: 'نظر نمونه حساب آزمایشی', text: 'نمونه بازخورد درباره کیفیت بسته‌بندی و تجربه دریافت سفارش.', photoUrl: null },
  { id: 'home-review-2', authorId: 'demo-reviewer-2', name: 'نمونه نظر ۲', text: 'نمونه بازخورد درباره انتخاب محصول و تجربه خرید.', photoUrl: null },
]

export const articles = [
  { id: 'necklace-guide', title: 'راهنمای انتخاب گردنبند بر اساس طول گردن و فرم چهره', image: image('article-04') },
  { id: 'ring-guide', title: 'چگونه سایز انگشتر مناسب را انتخاب کنیم؟', image: image('article-03') },
  { id: 'bracelet-guide', title: 'راهنمای انتخاب دستبند متناسب با استایل', image: image('article-02') },
  { id: 'jewelry-care', title: 'چند نکته برای نگهداری زیورآلات طلا', image: image('article-01') },
]
