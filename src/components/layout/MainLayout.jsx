import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import CartDrawer from '../cart/CartDrawer.jsx'
import { CartDrawerContext } from '../../hooks/useCartDrawer.js'
import useDemoCart from '../../hooks/useDemoCart.js'
import useDemoAuth from '../../hooks/useDemoAuth.js'
import { useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import '../../styles/motion.css'
import '../../styles/overlay.css'
import '../../styles/micro-interactions.css'
import { scrollHomeToTop } from '../../utils/motion.js'

export default function MainLayout({ children }) {
  const location = useLocation()
  const [openAt,setOpenAt] = useState(null)
  const cart = useDemoCart()
  const signedIn = useDemoAuth()
  const openCart = useCallback(()=>setOpenAt(location.key),[location.key])
  const closeCart = useCallback(()=>setOpenAt(null),[])
  const cartOpen = openAt === location.key
  const cancelHomeScroll = useRef(null)
  const handleHomeScroll = useCallback(() => {
    cancelHomeScroll.current?.()
    cancelHomeScroll.current = scrollHomeToTop()
  }, [])

  // A new page starts at the top. Query-only updates (e.g. shop filters)
  // deliberately retain the user's current scroll position.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return () => cancelHomeScroll.current?.()
  }, [location.pathname])

  return (
    <CartDrawerContext.Provider value={openCart}>
    <div className="gold-motion-root flex min-h-screen flex-col overflow-x-clip">
      <Header key={location.key} onScrollHome={handleHomeScroll} onOpenCart={openCart} cartCount={cart.quantity} signedIn={signedIn} />
      <main className="flex-1">{children}</main>
      <Footer />
      {cartOpen && <CartDrawer onClose={closeCart}/> }
    </div>
    </CartDrawerContext.Provider>
  )
}
