import { DEMO_PROFILE_ID } from '../services/profilePhoto.js'

const asset = name => `${import.meta.env.BASE_URL}assets/images/figma-about/${name}.svg`

export const aboutImages = {
  banner: asset('banner-background'),
  bannerJewelry: asset('banner-jewelry'),
  introBack: asset('intro-back'),
  introFront: asset('intro-front'),
  story: asset('story'),
  credential: asset('credential-document'),
}

// The figures and credential graphics are from the supplied Figma mockup,
// not independently verified store information.
export const aboutStats = [
  { value: '۱۳۹۰', label: 'آغاز فعالیت' },
  { value: '۲۹۱۶۰', label: 'کاربران فعال' },
  { value: '۳۵۷۰۰', label: 'خرید آنلاین موفق' },
]

export const aboutCredentials = [
  { label: 'مجوز کشوری کسب و کار مجازی', image: asset('credential-virtual-business') },
  { label: 'عضویت در سامانه ساماندهی', image: asset('credential-organizer') },
  { label: 'پروانه عضویت اتاق بازرگانی', image: asset('credential-chamber') },
  { label: 'اتحادیه طلا و جواهر', image: asset('credential-jewelry-union') },
  { label: 'استاندارد ایران', image: asset('credential-standard') },
  { label: 'نماد اعتماد الکترونیکی', image: asset('credential-enamad') },
]

export const aboutValues = [
  {
    id: 'pricing',
    label: 'شفافیت در قیمت‌گذاری',
    text: 'شفافیت یکی از اصول اصلی برند است. ما باور داریم مشتری باید بداند هزینه‌ای که پرداخت می‌کند، چگونه محاسبه شده است. به همین دلیل، اجزای مؤثر در قیمت نهایی، از جمله وزن محصول، نرخ طلای روز، اجرت ساخت، سود و مالیات، به‌صورت دقیق و شفاف اعلام می‌شود. هدف ما این است که خرید طلا برای مشتریان، تجربه‌ای روشن، معتبر و بدون ابهام باشد.',
    points: ['وزن محصول', 'نرخ طلای روز', 'اجرت ساخت', 'سود', 'مالیات'],
  },
  {
    id: 'quality',
    label: 'کیفیت در عیار و تولید',
    text: 'شناخت مشخصات هر محصول به انتخاب آگاهانه کمک می‌کند. در نسخه کامل فروشگاه، اطلاعات عیار، وزن، مواد و مشخصات ساخت در صفحه جزئیات محصول ارائه خواهد شد.',
    points: ['عیار طلا', 'وزن دقیق', 'مشخصات محصول', 'کنترل کیفیت'],
  },
  {
    id: 'experience',
    label: 'تجربه منحصربه‌فرد خرید',
    text: 'هدف ما فراهم کردن تجربه‌ای ساده و آگاهانه برای انتخاب طلاست؛ از مشاهده دسته‌بندی‌ها و جزئیات محصول تا انتخاب روش ارسال و پیگیری سفارش. بخش پشتیبانی نیز مسیر ارتباط با فروشگاه را فراهم می‌کند.',
    points: ['انتخاب محصول', 'راهنمای خرید', 'ارسال', 'پشتیبانی'],
  },
]

export const aboutTeam = [
  { id: 'team-04', name: 'نام عضو تیم', role: 'مدیر و بنیان‌گذار', image: asset('team-04') },
  { id: 'team-03', name: 'نام عضو تیم', role: 'فروشنده', image: asset('team-03') },
  { id: 'team-02', name: 'نام عضو تیم', role: 'ادمین و پشتیبان', image: asset('team-02') },
  { id: 'team-01', name: 'نام عضو تیم', role: 'مدیر و بنیان‌گذار', image: asset('team-01') },
]

export const aboutReviews = [
  { id: 'review-1', authorId: DEMO_PROFILE_ID, name: 'نظر نمونه حساب آزمایشی', text: 'بسته‌بندی خیلی شیک و زیبایی داشت. خود کار هم بسیار ظریف و باکیفیت بود و به‌موقع به دستم رسید.', photoUrl: null },
  { id: 'review-2', authorId: 'demo-reviewer-2', name: 'نمونه نظر مشتری', text: 'از ظاهر محصول و بسته‌بندی آن راضی بودم؛ تجربه خرید و دریافت سفارش خیلی خوب بود.', photoUrl: null },
  { id: 'review-3', authorId: 'demo-reviewer-3', name: 'نمونه نظر مشتری', text: 'مشخصات محصول و راهنمای انتخاب به من کمک کرد تا خرید آگاهانه‌تری داشته باشم.', photoUrl: null },
  { id: 'review-4', authorId: 'demo-reviewer-4', name: 'نمونه نظر مشتری', text: 'از پاسخگویی و پیگیری سفارش رضایت داشتم.', photoUrl: null },
]
