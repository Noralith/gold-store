import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import AboutPage from '../pages/AboutPage.jsx'
import ContactPage from '../pages/ContactPage.jsx'
import FaqPage from '../pages/FaqPage.jsx'
import WebsiteGuidePage from '../pages/WebsiteGuidePage.jsx'
import BlogPage from '../pages/BlogPage.jsx'
import BlogPostPage from '../pages/BlogPostPage.jsx'
import AccountLayout from '../pages/account/AccountLayout.jsx'
import AccountDashboard from '../pages/account/AccountDashboard.jsx'
import { AccountOrders, AccountOrderDetail } from '../pages/account/AccountOrders.jsx'
import AccountProfile from '../pages/account/AccountProfile.jsx'
import AccountAddresses from '../pages/account/AccountAddresses.jsx'
import { AccountFavorites, AccountNotifications, AccountReviews, AccountWallet, AccountCustomOrders } from '../pages/account/AccountExtras.jsx'
import ShopPage from '../pages/ShopPage.jsx'
import ProductPage from '../pages/ProductPage.jsx'
import ProductReviewsPage from '../pages/ProductReviewsPage.jsx'
import CustomerReviewsPage from '../pages/CustomerReviewsPage.jsx'
import TermsPage from '../pages/TermsPage.jsx'
import SizeGuidePage from '../pages/SizeGuidePage.jsx'
import CartPage from '../pages/CartPage.jsx'
import CheckoutPage from '../pages/CheckoutPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import PaymentDemoPage from '../pages/PaymentDemoPage.jsx'
import PaymentResultPage from '../pages/PaymentResultPage.jsx'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/website-guide" element={<WebsiteGuidePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/product/:slug" element={<ProductPage />} />
      <Route path="/product/:slug/reviews" element={<ProductReviewsPage />} />
      <Route path="/reviews" element={<CustomerReviewsPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/size-guide" element={<SizeGuidePage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/checkout/pay/:id" element={<PaymentDemoPage />} />
      <Route path="/checkout/result/:id" element={<PaymentResultPage />} />
      <Route path="/category/:slug" element={<ShopPage />} />
      <Route path="/account" element={<AccountLayout />}>
        <Route index element={<AccountDashboard />} />
        <Route path="orders" element={<AccountOrders />} />
        <Route path="orders/:id" element={<AccountOrderDetail />} />
        <Route path="profile" element={<AccountProfile />} />
        <Route path="addresses" element={<AccountAddresses />} />
        <Route path="favorites" element={<AccountFavorites />} />
        <Route path="notifications" element={<AccountNotifications />} />
        <Route path="reviews" element={<AccountReviews />} />
        <Route path="wallet" element={<AccountWallet />} />
        <Route path="custom-orders" element={<AccountCustomOrders />} />
      </Route>
      <Route path="*" element={<PlaceholderPage title="۴۰۴ - صفحه پیدا نشد" />} />
    </Routes>
  )
}
