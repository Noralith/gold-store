import { formatNumber } from '../../utils/formatNumber.js'
import { Link } from 'react-router-dom'
import ActionLink from '../ui/ActionLink.jsx'
import Chevron from '../ui/Chevron.jsx'
import { orderStatus } from '../../services/demoOrders.js'
import { effectiveStatus } from '../../services/demoAccount.js'

const icons = {
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  orders:'M4 7h16v14H4zM4 7l4-4h8l4 4M9 11h6',
  profile:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
  addresses:'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  favorites:'M20.8 8.7c0 3.3-7.1 8-8.8 9.3-1.7-1.3-8.8-6-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z',
  notifications:'M5 10a7 7 0 0 1 14 0c0 5 2 6 2 7H3c0-1 2-2 2-7ZM10 21h4',
  reviews:'M4 4h16v12H9l-5 5ZM8 8h8M8 12h5',
  wallet:'M3 5h16v15H3zM19 9h3v7h-6a3.5 3.5 0 0 1 0-7z',
  custom:'M12 3 21 9 12 21 3 9ZM3 9h18M8 9l4 12 4-12',
  logout:'M10 4H4v16h6M10 12h11m-4-4 4 4-4 4',
}
export function AccountIcon({name,className=''}) {
  return <svg className={'ac-icon '+className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]??icons.orders}/></svg>
}
export const accountNav = [
  { to:'/account',title:'پیشخوان',icon:'dashboard' },
  { to:'/account/orders',title:'سفارش‌های من',icon:'orders' },
  { to:'/account/profile',title:'اطلاعات حساب',icon:'profile' },
  { to:'/account/addresses',title:'آدرس‌های من',icon:'addresses' },
  { to:'/account/favorites',title:'علاقه‌مندی‌ها',icon:'favorites' },
  { to:'/account/notifications',title:'اعلان‌ها',icon:'notifications' },
  { to:'/account/reviews',title:'نظرات من',icon:'reviews' },
  { to:'/account/wallet',title:'کیف پول و تراکنش‌ها',icon:'wallet' },
  { to:'/account/custom-orders',title:'سفارش‌های ساخت',icon:'custom' },
]
export const number = formatNumber
export const money = value => number(value)+' تومان'
export const date = value => Number.isFinite(value)?new Intl.DateTimeFormat('fa-IR',{dateStyle:'medium'}).format(value):'—'
export function AccountHeading({title,children}) {
  return <header className="ac-heading"><h1>{title}</h1>{children}</header>
}
export function AccountEmpty({icon='orders',title,description,to,action}) {
  return <div className="ac-panel ac-empty"><span className="ac-empty-icon"><AccountIcon name={icon}/></span><h2>{title}</h2><p>{description}</p>{to&&<ActionLink to={to}>{action}</ActionLink>}</div>
}
export function OrderBadge({order,now}) {
  const status=effectiveStatus(order,now)
  return <span className={'ac-order-status ac-status-'+status}>{orderStatus[status]??'سفارش آزمایشی'}</span>
}
export function OrderList({orders,now}) {
  return <div className="ac-order-list">{orders.map(order=><Link className="ac-panel ac-order-row" to={'/account/orders/'+encodeURIComponent(order.id)} key={order.id}>
    <span className="ac-order-icon"><AccountIcon name="orders"/></span>
    <div><strong dir="ltr">{order.id}</strong><small>{date(order.createdAt)}</small></div>
    <OrderBadge order={order} now={now}/>
    <strong className="ac-amount">{money(order.total)}</strong>
    <Chevron direction="left"/>
  </Link>)}</div>
}
