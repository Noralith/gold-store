import { useRef } from 'react'
import ActionButton from '../ui/ActionButton.jsx'
import { guideAssets } from '../../data/websiteGuide.js'

export default function GuideVideo({ onViewSteps }) {
  const dialogRef = useRef(null)
  const videoRef = useRef(null)

  function viewSteps() {
    dialogRef.current?.close()
    onViewSteps()
  }

  return (
    <section className="website-guide-video" aria-label="آموزش استفاده از سایت">
      <p className="website-guide-info">
        این آموزش، راهنمای جامع و کامل از ثبت‌نام، انتخاب محصول، خرید و پیگیری سفارش می‌باشد.
      </p>
      <button type="button" className="website-guide-cover"
        aria-haspopup="dialog" aria-label={guideAssets.video ? 'پخش ویدئوی آموزشی' : 'مشاهده راهنمای آموزشی'}
        onClick={() => dialogRef.current?.showModal()}>
        <img src={guideAssets.cover} alt="" width="675" height="389"/>
        <span className="website-guide-play">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 6.5a3 3 0 0 1 4.5-2.6l13 9a3 3 0 0 1 0 5.2l-13 9A3 3 0 0 1 10 24.5Z"/>
          </svg>
        </span>
      </button>
      {!guideAssets.video && <p className="website-guide-video-note">فایل ویدئویی هنوز ارائه نشده است؛ راهنمای تصویری مراحل خرید در دسترس است.</p>}
      <dialog ref={dialogRef} className="website-guide-dialog" aria-labelledby="guide-dialog-title"
        onClose={() => videoRef.current?.pause()}>
        <div className="website-guide-dialog-head">
          <h2 id="guide-dialog-title">آموزش استفاده از سایت</h2>
          <button type="button" aria-label="بستن" className="website-guide-dialog-close" onClick={() => dialogRef.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
          </button>
        </div>
        {guideAssets.video
          ? <video ref={videoRef} src={guideAssets.video} poster={guideAssets.cover} controls playsInline preload="none"/>
          : <>
              <p>نسخه ویدئویی هنوز آماده نیست. آموزش تصویری و مرحله‌به‌مرحله را از بخش راهنما دنبال کنید.</p>
              <ActionButton onClick={viewSteps}>مشاهده راهنمای تصویری</ActionButton>
            </>
        }
      </dialog>
    </section>
  )
}
