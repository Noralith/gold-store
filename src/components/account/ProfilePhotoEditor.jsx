import { useId, useRef, useState, useSyncExternalStore } from 'react'
import UserAvatar from '../ui/UserAvatar.jsx'
import { DEMO_PROFILE_ID, getDemoPhoto, prepareProfilePhoto, saveDemoPhoto, subscribeDemoPhoto } from '../../services/profilePhoto.js'

const emptyServerPhoto = () => null
const actionClass = 'inline-flex cursor-pointer items-center justify-center rounded-[var(--radius-card)] border border-[color:var(--color-border)] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60'

export default function ProfilePhotoEditor() {
  const photo = useSyncExternalStore(subscribeDemoPhoto, getDemoPhoto, emptyServerPhoto)
  const fileInput = useRef(null)
  const helpId = useId()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  async function handleSelect(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || loading) return
    setLoading(true)
    setMessage('')
    setError(false)
    try {
      const prepared = await prepareProfilePhoto(file)
      saveDemoPhoto(prepared)
      setMessage('عکس پروفایل ذخیره شد.')
    } catch (reason) {
      setError(true)
      setMessage(reason instanceof Error ? reason.message : 'ذخیره تصویر ناموفق بود.')
    } finally {
      setLoading(false)
    }
  }

  function handleRemove() {
    try {
      saveDemoPhoto(null)
      setError(false)
      setMessage('عکس حذف شد و تصویر پیش‌فرض فعال است.')
    } catch (reason) {
      setError(true)
      setMessage(reason instanceof Error ? reason.message : 'حذف تصویر ناموفق بود.')
    }
  }

  return (
    <section className="rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-white p-5 sm:p-8" aria-labelledby="profile-photo-heading">
      <h2 id="profile-photo-heading" className="text-lg font-semibold">عکس پروفایل</h2>
      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <UserAvatar authorId={DEMO_PROFILE_ID} name="حساب آزمایشی" className="w-28 sm:w-32" />
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p id={helpId} className="text-sm leading-7">عکس JPG، PNG یا WebP، حداکثر ۵ مگابایت. تصویر برای پروفایل به‌صورت مربعی آماده می‌شود.</p>
          <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleSelect} aria-describedby={helpId} />
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
            <button type="button" disabled={loading} onClick={() => fileInput.current?.click()} aria-busy={loading} className={`${actionClass} bg-[color:var(--color-button)] text-white enabled:hover:bg-[color:var(--color-button-hover)] disabled:cursor-wait`}>
              {loading ? 'در حال آماده‌سازی...' : photo ? 'تغییر عکس' : 'انتخاب عکس'}
            </button>
            <button type="button" disabled={!photo || loading} onClick={handleRemove} className={`${actionClass} bg-white text-[color:var(--color-button)] enabled:hover:bg-[color:var(--color-bg)]`}>حذف عکس</button>
          </div>
          <p role={error ? 'alert' : 'status'} className="mt-3 min-h-6 text-sm leading-6 text-[color:var(--color-text-dark)]">{message}</p>
          <p className="text-xs leading-6 text-[color:var(--color-button)]">نسخه آزمایشی: عکس فقط در همین مرورگر ذخیره می‌شود. در دستگاه مشترک، پس از تست آن را حذف کنید.</p>
        </div>
      </div>
    </section>
  )
}
