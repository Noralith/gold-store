import { Link } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <nav
        aria-label="ناوبری آزمایشی"
        className="flex flex-wrap justify-center gap-6 border-b p-6 text-emerald-600"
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
      </main>
    </div>
  )
}
