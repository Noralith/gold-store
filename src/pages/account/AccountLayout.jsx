import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Container from '../../components/layout/Container.jsx'
import UserAvatar from '../../components/ui/UserAvatar.jsx'
import Chevron from '../../components/ui/Chevron.jsx'
import { AccountIcon, accountNav, number } from '../../components/account/AccountUI.jsx'
import { useDemoNotifications, useDemoProfile } from '../../hooks/useDemoAccount.js'
import useDemoAuth from '../../hooks/useDemoAuth.js'
import { DEMO_PROFILE_ID } from '../../services/profilePhoto.js'
import { endDemoSession } from '../../services/demoAuth.js'
import '../../styles/account.css'

function AccountShell() {
  const profile=useDemoProfile()
  const unread=useDemoNotifications().filter(item=>!item.read).length
  const navigate=useNavigate()
  const location=useLocation()
  const current=accountNav.find(item=>item.to!=='/account'&&location.pathname.startsWith(item.to))
  function logout() { endDemoSession(); navigate('/',{replace:true}) }
  return <Container className="ac-page">
    <nav className="ac-breadcrumb" aria-label="مسیر صفحه"><Link to="/">خانه</Link><Chevron direction="left"/><Link to="/account">حساب کاربری</Link>{current&&<><Chevron direction="left"/><span aria-current="page">{current.title}</span></>}</nav>
    <div className="ac-layout">
      <aside className="ac-sidebar">
        <div className="ac-sidebar-user"><UserAvatar authorId={DEMO_PROFILE_ID} name={profile.name} className="w-16"/><div><strong>{profile.name}</strong><small>حساب آزمایشی</small></div></div>
        <nav className="ac-navigation" aria-label="منوی حساب کاربری">{accountNav.map(item=><NavLink key={item.to} to={item.to} end={item.to==='/account'} className={({isActive})=>'ac-nav-link'+(isActive?' ac-nav-active':'')}><AccountIcon name={item.icon}/><span>{item.title}</span>{item.icon==='notifications'&&unread>0&&<b className="ac-count">{number(unread)}</b>}<Chevron direction="left" className="ac-nav-chevron"/></NavLink>)}</nav>
        <button className="ac-nav-link ac-logout" type="button" onClick={logout}><AccountIcon name="logout"/><span>خروج از حساب</span></button>
      </aside>
      <section className="ac-content"><Outlet/></section>
    </div>
    <p className="ac-demo-note">نسخه نمایشی فروشگاه؛ داده‌های نمونه فقط در این مرورگر ذخیره می‌شوند. از اطلاعات واقعی هویتی و بانکی استفاده نکنید.</p>
  </Container>
}
export default function AccountLayout() {
  const signedIn=useDemoAuth()
  const location=useLocation()
  return signedIn?<AccountShell/>:<Navigate to={'/login?next='+encodeURIComponent(location.pathname)} replace/>
}
