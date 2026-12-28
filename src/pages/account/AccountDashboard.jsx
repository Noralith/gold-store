import { Link } from 'react-router-dom'
import ActionLink from '../../components/ui/ActionLink.jsx'
import Chevron from '../../components/ui/Chevron.jsx'
import { AccountHeading, AccountIcon, AccountEmpty, OrderList, number } from '../../components/account/AccountUI.jsx'
import { useDemoProfile,useDemoFavorites,useDemoNotifications,useDemoAddresses,useAccountClock } from '../../hooks/useDemoAccount.js'
import { useDemoOrders } from '../../hooks/useDemoOrders.js'

export default function AccountDashboard() {
  const profile=useDemoProfile()
  const orders=useDemoOrders()
  const favorites=useDemoFavorites()
  const notifications=useDemoNotifications()
  const addresses=useDemoAddresses()
  const now=useAccountClock()
  const stats=[
    {title:'سفارش‌های من',count:orders.length,to:'/account/orders',icon:'orders'},
    {title:'علاقه‌مندی‌ها',count:favorites.length,to:'/account/favorites',icon:'favorites'},
    {title:'آدرس‌ها',count:addresses.length,to:'/account/addresses',icon:'addresses'},
    {title:'اعلان‌های خوانده‌نشده',count:notifications.filter(item=>!item.read).length,to:'/account/notifications',icon:'notifications'},
  ]
  return <>
    <AccountHeading title="پیشخوان حساب کاربری"/>
    <section className="ac-welcome ac-panel"><div><h2>{profile.name} عزیز، خوش آمدید.</h2><p>سفارش‌ها، اطلاعات حساب و محصولات موردعلاقه خود را مدیریت کنید.</p></div><ActionLink to="/shop">مشاهده فروشگاه</ActionLink></section>
    <div className="ac-stat-grid">{stats.map(item=><Link to={item.to} className="ac-panel ac-stat" key={item.to}><span className="ac-stat-icon"><AccountIcon name={item.icon}/></span><div><strong>{number(item.count)}</strong><small>{item.title}</small></div><Chevron direction="left"/></Link>)}</div>
    <section className="ac-section"><div className="ac-section-heading"><h2>آخرین سفارش‌ها</h2><ActionLink to="/account/orders" size="compact">مشاهده همه</ActionLink></div>{orders.length?<OrderList orders={orders.slice(0,3)} now={now}/>:<AccountEmpty title="هنوز سفارشی ندارید" description="پس از تکمیل خرید آزمایشی، سفارش شما در این قسمت نمایش داده می‌شود." to="/shop" action="شروع خرید"/>}</section>
  </>
}
