import { Link, useLocation } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes.jsx'
import DesignTokenPreview from './components/ui/DesignTokenPreview.jsx'

export default function App() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen">
      <nav
        aria-label="ناوبری آزمایشی"
        className="flex flex-wrap justify-center gap-6 border-b border-[color:var(--color-border)] p-6 text-[color:var(--color-text-dark)]"
      >
        <Link to="/">خانه</Link>
        <Link to="/shop">فروشگاه</Link>
        <Link to="/product/sample-ring">محصول آزمایشی</Link>
        <Link to="/about">درباره ما</Link>
        <Link to="/contact">تماس با ما</Link>
        <Link to="/cart">سبد خرید</Link>
        <Link to="/account">حساب کاربری</Link>
      </nav>

      <main>
        <AppRoutes />

        {pathname === '/' && <DesignTokenPreview />}
      </main>
    </div>
  )
}
