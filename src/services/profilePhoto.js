// Demo-only storage. Replace these methods with the authenticated profile API
// when backend authentication and media upload are implemented.
export const DEMO_PROFILE_ID = 'demo-account'
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']

const STORAGE_KEY = 'gold-store.demo.profile-photo.v1'
const CHANGE_EVENT = 'gold-store:profile-photo-changed'
const PHOTO_PATTERN = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/

export function getDemoPhoto() {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value && PHOTO_PATTERN.test(value) ? value : null
  } catch {
    return null
  }
}

export function subscribeDemoPhoto(listener) {
  function onStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) listener()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(CHANGE_EVENT, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(CHANGE_EVENT, listener)
  }
}

export function saveDemoPhoto(value) {
  if (value !== null && !PHOTO_PATTERN.test(value)) throw new Error('عکس معتبر نیست.')
  try {
    if (value === null) window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    throw new Error('ذخیره عکس در مرورگر امکان‌پذیر نیست. فضای ذخیره‌سازی یا تنظیمات مرورگر را بررسی کنید.')
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function resolveAvatarPhoto(authorId, photoUrl, demoPhoto) {
  // The viewer's photo must never be shown on a different review author's card.
  return authorId === DEMO_PROFILE_ID ? demoPhoto : photoUrl || null
}

export async function prepareProfilePhoto(file) {
  if (!file || !PHOTO_TYPES.includes(file.type)) {
    throw new Error('فقط فایل JPG، PNG یا WebP قابل انتخاب است.')
  }
  if (file.size === 0 || file.size > MAX_PHOTO_BYTES) {
    throw new Error('حجم تصویر باید بیشتر از صفر و حداکثر ۵ مگابایت باشد.')
  }
  const objectUrl = URL.createObjectURL(file)
  try {
    const image = new Image()
    const loaded = new Promise((resolve, reject) => {
      image.onload = resolve
      image.onerror = () => reject(new Error('فایل تصویر خراب یا غیرقابل خواندن است.'))
    })
    image.src = objectUrl
    await loaded
    if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 40_000_000) {
      throw new Error('ابعاد تصویر نامعتبر یا بیش از حد بزرگ است.')
    }
    const sourceSide = Math.min(image.naturalWidth, image.naturalHeight)
    const side = Math.min(512, sourceSide)
    const canvas = document.createElement('canvas')
    canvas.width = side
    canvas.height = side
    const context = canvas.getContext('2d')
    if (!context) throw new Error('آماده‌سازی تصویر امکان‌پذیر نیست.')
    context.fillStyle = '#FFFFFF'
    context.fillRect(0, 0, side, side)
    context.drawImage(
      image, (image.naturalWidth - sourceSide) / 2, (image.naturalHeight - sourceSide) / 2,
      sourceSide, sourceSide, 0, 0, side, side,
    )
    return canvas.toDataURL('image/jpeg', 0.86)
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}
