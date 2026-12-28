import { Link } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import ProfilePhotoEditor from '../components/account/ProfilePhotoEditor.jsx'
import UserAvatar from '../components/ui/UserAvatar.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import { DEMO_PROFILE_ID } from '../services/profilePhoto.js'
import useDemoAuth from '../hooks/useDemoAuth.js'
import { endDemoSession } from '../services/demoAuth.js'

export default function AccountDemoPage({ profile = false }) {
  const signedIn = useDemoAuth()
  return (
    <Container className="py-10 sm:py-14">
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs" aria-label="مسیر صفحه">
        <Link to="/">خانه</Link><span aria-hidden="true">‹</span>
        {profile ? <><Link to="/account">حساب کاربری</Link><span aria-hidden="true">‹</span><span aria-current="page">پروفایل</span></> : <span aria-current="page">حساب کاربری</span>}
      </nav>
      <h1 className="mb-3 text-2xl font-bold">{profile ? 'پروفایل کاربری' : 'حساب کاربری'}</h1>
      <p className="mb-6 text-xs leading-6 text-[color:var(--color-button)]">پیش‌نمایش حساب آزمایشی؛ ورود واقعی و طراحی کامل حساب کاربری در مرحله بعد انجام می‌شود.</p>
      {profile ? (
        <ProfilePhotoEditor />
      ) : (
        <section className="flex flex-wrap items-center gap-5 rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-white p-6">
          <UserAvatar authorId={DEMO_PROFILE_ID} name="حساب آزمایشی" className="w-24" />
          <div className="min-w-[140px] flex-1">
            <h2 className="text-lg font-semibold">حساب آزمایشی</h2>
            <p className="mt-2 text-sm">مدیریت عکس پروفایل</p>
          </div>
          <ActionLink to="/account/profile">ویرایش پروفایل</ActionLink>
        </section>
      )}
      {signedIn && <button type="button" onClick={endDemoSession} className="mt-6 block cursor-pointer text-sm text-[color:var(--color-button)] underline underline-offset-4">خروج از ورود آزمایشی</button>}
      <Link to="/about" className="mt-6 inline-block text-sm text-[color:var(--color-button)] underline underline-offset-4">مشاهده نتیجه در نظرات نمونه درباره ما</Link>
    </Container>
  )
}
