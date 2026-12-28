import { Link } from 'react-router-dom'
import Container from './Container.jsx'

const links = [
  ['صفحه اصلی', '/'], ['وبلاگ', '/blog'], ['فروشگاه', '/shop'], ['راهنمای خرید', '/faq'],
  ['تماس با ما', '/contact'], ['راهنمای تعیین سایز', '/size-guide'], ['درباره ما', '/about'], ['سوالات متداول', '/faq'],
  ['حساب کاربری', '/account'],
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[color:var(--color-border)] bg-[color:var(--color-bg)] py-10 sm:py-14">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1.15fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex max-w-sm items-center justify-center rounded-lg border border-[color:var(--color-border)] bg-white px-7 py-5"><img src="/assets/images/figma-home/logo.svg" alt="Jewelry" width="134" height="45" className="h-auto w-48"/></Link>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-xs sm:text-sm">
              {links.map(([label, href]) => <li key={label}><Link to={href} className="hover:text-[color:var(--color-button)]">• {label}</Link></li>)}
            </ul>
          </div>
          <div className="border-[color:var(--color-border)] md:border-r md:pr-7">
            <h2 className="mb-4 font-semibold">اطلاعات و ارتباط با ما</h2>
            <p className="max-w-xs text-sm leading-8">اطلاعات تماس نهایی فروشگاه پس از تأیید مالک ثبت خواهد شد.</p>
            <Link to="/contact" className="mt-4 inline-block text-sm underline underline-offset-4">صفحه تماس با ما</Link>
          </div>
          <div className="border-[color:var(--color-border)] md:border-r md:pr-7">
            <h2 className="mb-4 font-semibold">درباره گالری</h2>
            <p className="text-sm leading-8">اطلاعات مجوزها و نمادهای اعتماد پس از تأیید مالک فروشگاه نمایش داده می‌شود.</p>
          </div>
        </div>
        <div className="mt-9 border-t border-[color:var(--color-border)] pt-5 text-center text-xs">نسخه نمایشی رابط کاربری فروشگاه طلا</div>
      </Container>
    </footer>
  )
}
