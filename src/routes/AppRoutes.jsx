import { Routes, Route } from 'react-router-dom'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'

const routes = [
  { path: '/', title: 'صفحه اصلی' },
  { path: '/shop', title: 'فروشگاه' },
  { path: '/category/:slug', title: 'دسته‌بندی محصولات' },
  { path: '/product/:slug', title: 'جزئیات محصول' },
  { path: '/cart', title: 'سبد خرید' },
  { path: '/checkout', title: 'تسویه حساب' },
  { path: '/login', title: 'ورود به حساب کاربری' },
  { path: '/account', title: 'حساب کاربری' },
  { path: '/account/orders', title: 'سفارش‌های من' },
  { path: '/account/orders/:id', title: 'جزئیات سفارش' },
  { path: '/account/profile', title: 'پروفایل' },
  { path: '/account/addresses', title: 'آدرس‌ها' },
  { path: '/account/favorites', title: 'علاقه‌مندی‌ها' },
  { path: '/account/notifications', title: 'اعلان‌ها' },
  { path: '/blog', title: 'وبلاگ' },
  { path: '/blog/:slug', title: 'جزئیات مقاله' },
  { path: '/about', title: 'درباره ما' },
  { path: '/contact', title: 'تماس با ما' },
  { path: '/faq', title: 'سؤالات متداول' },
  { path: '/size-guide', title: 'راهنمای سایز' },
]

export default function AppRoutes() {
  return (
    <Routes>
      {routes.map(({ path, title }) => (
        <Route
          key={path}
          path={path}
          element={<PlaceholderPage title={title} />}
        />
      ))}

      <Route
        path="*"
        element={<PlaceholderPage title="۴۰۴ - صفحه پیدا نشد" />}
      />
    </Routes>
  )
}
