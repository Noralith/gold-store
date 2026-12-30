const root = `${import.meta.env.BASE_URL}assets/images/figma-blog`
export const blogImages = {
  archiveBackground: `${import.meta.env.BASE_URL}assets/images/figma-contact/banner-background.svg`,
  archiveJewelry: root + '/archive-jewelry.svg',
  detailBackground: root + '/detail-background.svg',
  detailJewelry: root + '/detail-jewelry.svg',
  card: root + '/card-ring.jpg',
  content: root + '/article-photo.svg',
}

export const blogCategories = [
  { id: 'necklaces', title: 'گردنبند' },
  { id: 'pearls', title: 'مرواریدی' },
  { id: 'clover', title: 'ونکلیف' },
  { id: 'rings', title: 'انگشتر' },
  { id: 'gemstones', title: 'نگین‌دار' },
  { id: 'bracelets', title: 'دستبند' },
  { id: 'care', title: 'نگهداری از طلا و جواهر' },
]

// Editorial demo content only; imported Figma photos are sample imagery.
const posts = [
  {
    slug: 'titanium-jewelry-guide',
    title: 'برای خرید زیورآلات تیتانیوم باید به چه نکاتی توجه کنیم؟',
    categories: ['care'],
    intro: 'انتخاب زیورآلات فقط به ظاهر آن‌ها محدود نمی‌شود. بهتر است پیش از خرید به جنس، طراحی، اندازه و تناسب قطعه با استایل خود توجه کنید. این راهنما چند نکته برای انتخاب آگاهانه‌تر معرفی می‌کند.',
    sections: [
      { title: 'جنس و مشخصات زیورآلات', text: 'مشخصات ثبت‌شده محصول را مطالعه کنید و درباره جنس، پوشش و نوع اتصالات آن سؤال بپرسید. ظاهر یک زیورآلات به‌تنهایی برای تشخیص جنس آن کافی نیست. اگر اطلاعات محصول مبهم است، از فروشنده توضیح بخواهید.' },
      { title: 'هماهنگی رنگ و استایل', text: 'ترکیب رنگ لباس و زیورآلات، فرم قطعه و موقعیتی که برای آن خرید می‌کنید را در نظر بگیرید. می‌توانید چند طرح را کنار هم مقایسه کنید و گزینه‌ای را انتخاب کنید که با سلیقه شخصی شما هماهنگ باشد.' },
      { title: 'اندازه و نگهداری', text: 'ابعاد و وزن قطعه را بررسی کنید و پیش از سفارش اندازه مناسب را انتخاب کنید. برای حفظ ظاهر زیورآلات، دستور نگهداری مخصوص همان محصول را از فروشنده دریافت کنید.' },
    ],
  },
  {
    slug: 'necklace-guide',
    title: 'راهنمای انتخاب گردنبند بر اساس طول گردن و فرم چهره',
    categories: ['necklaces'],
    intro: 'یک گردنبند مناسب می‌تواند فرم یقه و جزئیات لباس را برجسته‌تر کند. طول زنجیر و اندازه آویز را با استایل روزانه خود مقایسه کنید.',
    sections: [
      { title: 'انتخاب طول زنجیر', text: 'طول چند گردنبند را روی یقه‌های مختلف امتحان کنید. مدل‌های کوتاه‌تر نزدیک استخوان ترقوه قرار می‌گیرند و مدل‌های بلندتر می‌توانند با لباس‌های ساده ترکیب شوند.' },
      { title: 'تناسب آویز با لباس', text: 'اگر لباس جزئیات زیادی دارد، آویز ساده را امتحان کنید. برای لباس‌های ساده می‌توانید از طرح‌های شاخص‌تر استفاده کنید. در نهایت انتخاب به سلیقه شما بستگی دارد.' },
    ],
    link: { to: '/size-guide', label: 'راهنمای تعیین سایز' },
  },
  {
    slug: 'ring-guide',
    title: 'چگونه سایز انگشتر مناسب را انتخاب کنیم؟',
    categories: ['rings', 'gemstones'],
    intro: 'پیش از سفارش انگشتر، بهتر است اندازه انگشتی که قرار است حلقه روی آن قرار گیرد بررسی شود. یک اندازه‌گیری دقیق از تعویض غیرضروری جلوگیری می‌کند.',
    sections: [
      { title: 'اندازه‌گیری انگشت', text: 'از راهنمای تعیین سایز فروشگاه برای اندازه‌گیری استفاده کنید. عدد به‌دست‌آمده را با جدول اندازه‌های محصول مقایسه کنید و به عرض حلقه نیز توجه داشته باشید.' },
      { title: 'بررسی انتخاب نهایی', text: 'اگر بین دو اندازه مردد هستید، مشخصات مدل مورد نظر را با پشتیبانی بررسی کنید. انتخاب اندازه بر اساس حدس می‌تواند باعث نامناسب بودن حلقه شود.' },
    ],
    link: { to: '/size-guide', label: 'راهنمای تعیین سایز انگشتر' },
  },
  {
    slug: 'bracelet-guide',
    title: 'راهنمای انتخاب دستبند متناسب با استایل',
    categories: ['bracelets'],
    intro: 'دستبند ظریف یا یک مدل شاخص، هر کدام می‌توانند حال‌وهوای متفاوتی به استایل شما بدهند. راحتی و اندازه را هنگام انتخاب فراموش نکنید.',
    sections: [
      { title: 'اندازه مناسب', text: 'محیط مچ را بر اساس راهنمای اندازه‌گیری به‌دست آورید و طول دستبند را متناسب با مدل و راحتی مورد نظر خود بررسی کنید.' },
      { title: 'ترکیب دستبندها', text: 'مدل‌های ظریف را می‌توان کنار ساعت یا سایر دستبندها قرار داد. قبل از خرید بررسی کنید که کنار هم قرار گرفتن قطعات باعث گیر کردن یا فشار به اتصالات نشود.' },
    ],
    link: { to: '/size-guide', label: 'راهنمای تعیین سایز دستبند' },
  },
  {
    slug: 'jewelry-care',
    title: 'چند نکته برای نگهداری زیورآلات طلا',
    categories: ['care'],
    intro: 'نگهداری منظم و قرار دادن زیورآلات در فضای مناسب، به حفظ ظاهر و جلوگیری از گره خوردن یا تماس غیرضروری قطعات با یکدیگر کمک می‌کند.',
    sections: [
      { title: 'نگهداری جداگانه', text: 'قطعات ظریف را جدا از یکدیگر قرار دهید و هنگام جابه‌جایی مراقب زنجیرها و قفل‌های کوچک باشید.' },
      { title: 'مراقبت متناسب با محصول', text: 'جنس سنگ، اتصالات و پوشش زیورآلات ممکن است متفاوت باشد. پیش از استفاده از مواد تمیزکننده، روش مناسب همان محصول را از فروشنده بپرسید.' },
    ],
  },
  {
    slug: 'pearl-style',
    title: 'چگونه زیورآلات مرواریدی را با لباس ست کنیم؟',
    categories: ['pearls'],
    intro: 'زیورآلات مرواریدی می‌توانند در کنار لباس‌های ساده یا رسمی جلوه‌ای آرام و ظریف ایجاد کنند. تناسب اندازه و رنگ قطعات را در نظر بگیرید.',
    sections: [
      { title: 'انتخاب رنگ و اندازه', text: 'رنگ و اندازه مروارید را در کنار رنگ لباس امتحان کنید. استفاده از قطعات کوچک‌تر برای ترکیب‌های مینیمال یک انتخاب رایج است.' },
      { title: 'ترکیب با سایر زیورآلات', text: 'می‌توانید مروارید را کنار زنجیرهای ساده یا حلقه‌های ظریف قرار دهید. از تجمع قطعاتی که به یکدیگر گیر می‌کنند خودداری کنید.' },
    ],
  },
  {
    slug: 'clover-jewelry',
    title: 'راهنمای انتخاب زیورآلات با طرح شبدر',
    categories: ['clover', 'necklaces'],
    intro: 'طرح شبدر در گردنبند و دستبند استفاده می‌شود و می‌تواند در اندازه‌ها و رنگ‌های گوناگون با استایل‌های مختلف هماهنگ شود.',
    sections: [
      { title: 'انتخاب اندازه طرح', text: 'بزرگی آویز و طول زنجیر را در تناسب با لباس و سایر زیورآلات بررسی کنید. مدل ساده برای استفاده روزمره انتخابی کم‌جزئیات است.' },
      { title: 'بررسی مشخصات', text: 'پیش از سفارش، جنس بدنه و جزئیات ثبت‌شده محصول را مطالعه کنید. شباهت ظاهری به یک طرح به معنی یکسان بودن جنس یا ساخت آن نیست.' },
    ],
  },
  {
    slug: 'gemstone-ring-style',
    title: 'در انتخاب انگشتر نگین‌دار به چه نکاتی توجه کنیم؟',
    categories: ['rings', 'gemstones'],
    intro: 'فرم نگین، اندازه حلقه و طراحی پایه از عوامل مهم در انتخاب یک انگشتر نگین‌دار هستند.',
    sections: [
      { title: 'تناسب نگین و حلقه', text: 'ارتفاع و عرض نگین را در کنار پهنای حلقه بررسی کنید و مدل را با نوع استفاده مورد نظر خود مقایسه کنید.' },
      { title: 'مشخصات محصول', text: 'نوع نگین، جنس پایه و روش نگهداری آن را از مشخصات محصول یا پشتیبانی بررسی کنید.' },
    ],
  },
  {
    slug: 'necklace-layering',
    title: 'اصول ترکیب چند گردنبند با یکدیگر',
    categories: ['necklaces'],
    intro: 'ترکیب زنجیرهای چندلایه زمانی زیباتر به نظر می‌رسد که طول و اندازه آویزها تفاوت مناسبی داشته باشند.',
    sections: [
      { title: 'چیدمان طول‌ها', text: 'از دو زنجیر با طول متفاوت شروع کنید. طوری آن‌ها را قرار دهید که آویزها روی یکدیگر نیفتند.' },
      { title: 'هماهنگی جزئیات', text: 'در انتخاب طرح و رنگ اتصالات، هماهنگی میان قطعات و راحتی استفاده را در نظر بگیرید.' },
    ],
  },
  {
    slug: 'gift-jewelry',
    title: 'چگونه زیورآلات مناسب هدیه انتخاب کنیم؟',
    categories: ['bracelets', 'rings'],
    intro: 'برای انتخاب هدیه، سبک مورد علاقه دریافت‌کننده و موقعیتی که هدیه برای آن تهیه می‌شود را در نظر بگیرید.',
    sections: [
      { title: 'توجه به سلیقه', text: 'مدل‌های مورد علاقه فرد، رنگ زیورآلاتی که معمولا استفاده می‌کند و اندازه تقریبی آن‌ها می‌تواند راهنمای انتخاب باشد.' },
      { title: 'پیش از خرید', text: 'اندازه و مشخصات محصول را بررسی کنید و درباره شرایط تعویض از پشتیبانی سؤال کنید؛ قوانین فروشگاه هنوز نهایی نشده‌اند.' },
    ],
    link: { to: '/contact', label: 'ارتباط با پشتیبانی' },
  },
]

export const blogPosts = posts.map((post, index) => ({
  ...post,
  date: `۱۴۰۵/۰۹/${String(14 - index).padStart(2, '0').replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])}`,
  author: 'تحریریه فروشگاه',
  image: blogImages.card,
}))

export const blogCategoryTitle = id => blogCategories.find(category => category.id === id)?.title ?? ''
export const getBlogPost = slug => blogPosts.find(post => post.slug === slug)
export const BLOG_PAGE_SIZE = 6

export function normalizeBlogSearch(value) {
  return String(value ?? '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim().toLowerCase()
}

export function filterBlogPosts({ query = '', categories = [] } = {}) {
  const tokens = normalizeBlogSearch(query).split(' ').filter(Boolean)
  return blogPosts.filter(post => {
    const matchesCategory = !categories.length || categories.some(id => post.categories.includes(id))
    const content = normalizeBlogSearch([post.title, post.intro, ...post.categories.map(blogCategoryTitle)].join(' '))
    return matchesCategory && tokens.every(token => content.includes(token))
  })
}
export function blogPageCount(count) { return Math.max(1, Math.ceil(count / BLOG_PAGE_SIZE)) }
export function clampBlogPage(page, count) {
  return Math.max(1, Math.min(Number.isSafeInteger(Number(page)) ? Number(page) : 1, blogPageCount(count)))
}
