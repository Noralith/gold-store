import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import MegaMenu from './MegaMenu.jsx'
import '../../styles/mega-backdrop.css'

const navItems = [
  ['صفحه اصلی', '/'],
  ['درباره ما', '/about'],
  ['تماس با ما', '/contact'],
  ['سوالات متداول', '/faq'],
  ['وبلاگ', '/blog'],
]

function Icon({ name }) {
  const paths = {
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    heart: <path d="M20.8 8.7c0 3.3-7.1 8-8.8 9.3-1.7-1.3-8.8-6-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/>,
    user: <><circle cx="12" cy="8" r="3.2"/><path d="M5 20c.7-3.5 3.1-5.3 7-5.3s6.3 1.8 7 5.3"/></>,
    cart: <><path d="M3 4h2l2.2 11.2h10.9L21 8H6"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default function Header({ onOpenCart, onScrollHome, cartCount = 0, signedIn = false }) {
  const location = useLocation()
  const headerRef = useRef(null)
  const backdropRef = useRef(null)
  const menuButtonRef = useRef(null)
  const desktopCategoryRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const closeMenu = () => { setMenuOpen(false); setCategoriesOpen(false) }

  const closeCategories = () => {
    closeMenu()
    const trigger = [desktopCategoryRef.current, menuButtonRef.current]
    trigger.find(element => element?.getClientRects().length)?.focus()
  }

  const handleHomeClick = event => {
    closeMenu()
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (location.pathname === '/') {
      if (!location.search && !location.hash) event.preventDefault()
      onScrollHome()
    }
  }

  const handleCategoryNavigate = event => {
    closeMenu()
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  useEffect(() => {
    if (!menuOpen && !categoriesOpen) return
    const handlePointerDown = event => {
      if (!headerRef.current?.contains(event.target) && !backdropRef.current?.contains(event.target)) {
        setMenuOpen(false)
        setCategoriesOpen(false)
      }
    }
    const handleFocusIn = event => {
      if (categoriesOpen && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
        setCategoriesOpen(false)
      }
    }
    const handleKeyDown = event => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      setCategoriesOpen(false)
      const trigger = categoriesOpen
        ? [desktopCategoryRef.current, menuButtonRef.current]
        : [menuButtonRef.current]
      trigger.find(element => element?.getClientRects().length)?.focus()
    }
    const breakpoint = window.matchMedia('(min-width: 768px)')
    const handleBreakpoint = () => { setMenuOpen(false); setCategoriesOpen(false) }
    breakpoint.addEventListener('change', handleBreakpoint)
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)
    return () => {
      breakpoint.removeEventListener('change', handleBreakpoint)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', handleFocusIn)
    }
  }, [menuOpen, categoriesOpen])

  return (
    <>
    {categoriesOpen && createPortal(
      <div ref={backdropRef} className="gold-mega-backdrop" aria-hidden="true" onClick={closeCategories}/>,
      document.body
    )}
    <header data-site-header ref={headerRef} className="sticky top-0 z-50 shrink-0 bg-[color:var(--color-bg)]">
      <Container>
        <div className="flex min-h-[85px] items-center justify-between gap-3 border-b border-[color:var(--color-border)]">
          <div className="flex items-center gap-2">
            <button ref={menuButtonRef} type="button" aria-label="منوی موبایل" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => { setMenuOpen(v => !v); setCategoriesOpen(false) }} className="p-2 md:hidden">
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
            <Link to="/" onClick={handleHomeClick} className="block shrink-0"><img src={`${import.meta.env.BASE_URL}assets/images/figma-home/logo.svg`} alt="Jewelry" width="134" height="45" className="h-auto w-24 sm:w-[130px]"/></Link>
          </div>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link to="/cart" onClick={event => {
              closeMenu()
              if (onOpenCart && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault()
                onOpenCart()
              }
            }} aria-label={cartCount ? `سبد خرید، ${cartCount} محصول` : 'سبد خرید'} className="relative p-2"><Icon name="cart" />
              {cartCount>0 && <span className="absolute -left-1 -top-1 grid min-w-4 place-items-center rounded-full bg-[color:var(--color-button)] px-1 text-[10px] text-white">{cartCount.toLocaleString('fa-IR')}</span>}
            </Link>
            <Link to="/account/favorites" onClick={closeMenu} aria-label="علاقه‌مندی‌ها" className="p-2"><Icon name="heart" /></Link>
            <Link to="/shop?focus=search" onClick={closeMenu} aria-label="جستجو در فروشگاه" className="p-2"><Icon name="search" /></Link>
            <Link to={signedIn ? "/account" : "/login"} onClick={closeMenu} className="flex items-center gap-1 rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-white px-2 py-2 text-xs">
              <Icon name="user" /><span className="hidden sm:inline">{signedIn ? 'حساب کاربری' : 'ورود و ثبت‌نام'}</span><span className="sr-only sm:hidden">{signedIn ? 'حساب کاربری' : 'ورود'}</span>
            </Link>
          </div>
        </div>

        <div className="relative hidden min-h-12 items-center justify-between gap-4 border-b border-[color:var(--color-border)] md:flex">
          <nav aria-label="ناوبری اصلی" className="flex items-center gap-5 text-xs lg:gap-7 lg:text-sm">
            <NavLink to="/" end onClick={handleHomeClick} className="hover:text-[color:var(--color-button)]">صفحه اصلی</NavLink>
            <button ref={desktopCategoryRef} type="button" aria-expanded={categoriesOpen} aria-controls="desktop-mega-menu" onClick={() => setCategoriesOpen(v => !v)} className="cursor-pointer hover:text-[color:var(--color-button)]">دسته‌بندی محصولات</button>
            {navItems.slice(1).map(([label, href]) => <NavLink key={href} to={href} onClick={closeMenu} className="hover:text-[color:var(--color-button)]">{label}</NavLink>)}
          </nav>
          <span className="shrink-0 text-xs text-[color:var(--color-text-dark)]">نرخ طلا: اطلاعات نمایشی</span>
          {categoriesOpen && (
            <div className="mega-desktop-popup">
              <MegaMenu id="desktop-mega-menu" onNavigate={handleCategoryNavigate} />
            </div>
          )}
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="منوی موبایل" className="absolute inset-x-0 top-full max-h-[calc(100dvh_-_85px)] overflow-y-auto border-b border-[color:var(--color-border)] bg-[color:var(--color-bg)] px-4 py-3 shadow-sm md:hidden">
            <div className="grid gap-1">
              <NavLink to="/" end onClick={handleHomeClick} className="rounded px-3 py-2 text-sm">صفحه اصلی</NavLink>
              <button type="button" aria-expanded={categoriesOpen} aria-controls="mobile-mega-menu" onClick={() => setCategoriesOpen(v => !v)} className="cursor-pointer rounded px-3 py-2 text-start text-sm">دسته‌بندی محصولات</button>
              {categoriesOpen && <MegaMenu id="mobile-mega-menu" onNavigate={handleCategoryNavigate} />}
              <Link to="/shop" onClick={closeMenu} className="rounded px-3 py-2 text-sm">فروشگاه</Link>
              {navItems.slice(1).map(([label, href]) => <NavLink to={href} key={href} onClick={closeMenu} className="rounded px-3 py-2 text-sm">{label}</NavLink>)}
              <Link to="/size-guide" onClick={closeMenu} className="rounded px-3 py-2 text-sm">راهنمای سایز</Link>
              <Link to="/account" onClick={closeMenu} className="rounded px-3 py-2 text-sm">حساب کاربری</Link>
            </div>
          </nav>
        )}
      </Container>
    </header>
    </>
  )
}
