import { normalizeDigits } from './demoAuth.js'

// Convert Iranian domestic phone formatting to the international form
// shared by tel: and WhatsApp. Never hard-code a second copy of the number.
export function internationalContactPhone(value) {
  const clean = normalizeDigits(String(value ?? '')).replace(/[\s()-]/g,'')
  if (/^0\d{10}$/.test(clean)) return '98' + clean.slice(1)
  if (/^\+?98\d{10}$/.test(clean)) return clean.replace(/^\+/,'')
  if (/^0098\d{10}$/.test(clean)) return clean.slice(2)
  return null
}

const profileBases = {
  bale: 'https://ble.ir/',
  instagram: 'https://www.instagram.com/',
  telegram: 'https://t.me/',
  youtube: 'https://www.youtube.com/@',
}

export function contactHref(id,value) {
  const text = String(value ?? '').trim()
  if (!text) return null
  if (id==='phone'||id==='whatsapp') {
    const phone = internationalContactPhone(text)
    if (!phone) return null
    return id==='phone' ? 'tel:+'+phone : 'https://wa.me/'+phone
  }
  if (id==='email') {
    // Limit this demo to ordinary addresses, without mailto query injection.
    if (!/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(text)) return null
    return 'mailto:'+text
  }
  if (id==='location') return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(text)
  if (Object.hasOwn(profileBases,id)) {
    const handle = text.replace(/^@/,'')
    return /^[A-Za-z0-9_.-]{1,64}$/.test(handle) ? profileBases[id]+encodeURIComponent(handle) : null
  }
  return null
}

export function isExternalContact(href) {
  return typeof href==='string' && href.startsWith('https://')
}
