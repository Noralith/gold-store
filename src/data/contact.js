import { contactHref } from '../services/contactLinks.js'

const root = `${import.meta.env.BASE_URL}assets/images/figma-contact`
export const contactImages = {
  banner: root + '/banner-background.svg',
  jewelry: root + '/banner-jewelry.svg',
  map: root + '/map-preview.svg',
}

// Figma sample values only. Replace once the merchant confirms actual details.
// Links are enabled for demonstration only. Confirm all destinations before release.
const samplePhone = '۰۹۰۱۱۱۱۱۱۱۱'
const sampleSocial = '@testttttt'
export const contactDetails = [
  { id: 'phone', label: 'شماره تماس', value: samplePhone, dir: 'ltr' },
  { id: 'email', label: 'ایمیل', value: 'test123@example.test', dir: 'ltr' },
  { id: 'bale', label: 'بله', value: sampleSocial, dir: 'ltr' },
  { id: 'whatsapp', label: 'واتساپ', value: samplePhone, dir: 'ltr' },
  { id: 'instagram', label: 'اینستاگرام', value: sampleSocial, dir: 'ltr' },
  { id: 'telegram', label: 'تلگرام', value: sampleSocial, dir: 'ltr' },
  { id: 'youtube', label: 'یوتیوب', value: sampleSocial, dir: 'ltr' },
  { id: 'location', label: 'آدرس', value: 'شیراز، خیابان عفیف‌آباد، مرکز خرید ستاره فارس، طبقه منفی ۱، واحد ۵۰۰', dir: 'rtl' },
].map(item => ({ ...item, icon: root + '/icons/' + item.id + '.svg', href: contactHref(item.id,item.value) }))

export const contactHours = '۸ صبح الی ۱۱ شب'
