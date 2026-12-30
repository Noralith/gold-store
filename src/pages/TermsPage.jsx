import { Link } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'

export default function TermsPage() {
  return <Container className="py-10">
    <article className="mx-auto max-w-3xl space-y-5 rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-[color:var(--color-white)] p-6 leading-8">
      <h1 className="text-xl font-bold">قوانین و مقررات</h1>
      <p>متن نهایی قوانین فروشگاه پس از تأیید مالک فروشگاه منتشر خواهد شد.</p>
      <p>در نسخه فعلی، قیمت‌ها، موجودی و سفارش‌ها نمایشی هستند و پرداخت واقعی انجام نمی‌شود.</p>
      <p>برای آشنایی با روش خرید و پاسخ به پرسش‌ها، <Link className="underline text-[color:var(--color-button)]" to="/website-guide">راهنمای خرید</Link> و <Link className="underline text-[color:var(--color-button)]" to="/faq">سؤالات متداول</Link> را ببینید.</p>
    </article>
  </Container>
}
