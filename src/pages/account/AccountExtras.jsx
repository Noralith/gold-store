import { Link } from 'react-router-dom'
import ActionButton from '../../components/ui/ActionButton.jsx'
import Chevron from '../../components/ui/Chevron.jsx'
import ShopProductCard from '../../components/shop/ShopProductCard.jsx'
import { AccountHeading,AccountEmpty,AccountIcon,money,date,number } from '../../components/account/AccountUI.jsx'
import { useDemoFavorites,useDemoNotifications,useMyReviews } from '../../hooks/useDemoAccount.js'
import { useDemoOrders } from '../../hooks/useDemoOrders.js'
import { markNotificationsRead } from '../../services/demoAccount.js'
import ReviewReactionIcon from '../../components/ui/ReviewReactionIcon.jsx'
import { catalog } from '../../data/shopCatalog.js'
import '../../styles/shop.css'

export function AccountFavorites(){
  const items=useDemoFavorites()
  return <><AccountHeading title="علاقه‌مندی‌ها"><span className="ac-muted">{number(items.length)} محصول</span></AccountHeading>{items.length?<div className="ac-favorite-grid">{items.map(product=><ShopProductCard key={product.id} product={product}/>)}</div>:<AccountEmpty icon="favorites" title="لیست علاقه‌مندی‌ها خالی است" description="با انتخاب قلب کنار محصولات، آن‌ها در اینجا ذخیره می‌شوند." to="/shop" action="مشاهده محصولات"/>}</>
}
export function AccountNotifications(){
  const items=useDemoNotifications()
  const unread=items.filter(item=>!item.read)
  return <><AccountHeading title="اعلان‌ها">{items.length>0&&<ActionButton size="compact" disabled={!unread.length} onClick={()=>markNotificationsRead(unread.map(item=>item.id))}>خواندن همه</ActionButton>}</AccountHeading>{items.length?<div className="ac-notification-list">{items.map(item=><Link className={'ac-panel ac-notification'+(!item.read?' ac-unread':'')} to={item.href} key={item.id} onClick={()=>markNotificationsRead([item.id])}><span className="ac-order-icon"><AccountIcon name="notifications"/></span><div><strong>{item.title}{!item.read&&<span className="ac-unread-dot" aria-label="خوانده نشده"/>}</strong><p>{item.description}</p><small>{date(item.date)}</small></div><Chevron direction="left"/></Link>)}</div>:<AccountEmpty icon="notifications" title="اعلانی ندارید" description="پس از ثبت یا تغییر وضعیت سفارش نمونه، اعلان آن اینجا نمایش داده می‌شود."/>}</>
}
export function AccountReviews(){
  const reviews=useMyReviews()
  return <><AccountHeading title="نظرات من"/>{reviews.length?<div className="ac-order-list">{reviews.map(item=><article className="ac-panel ac-detail" key={item.id}><div className="ac-section-heading"><Link to={'/product/'+encodeURIComponent(item.productId)}><strong>{catalog.find(product=>product.id===item.productId)?.title??'محصول'}</strong></Link><ReviewReactionIcon value={item.reaction} size={30}/></div><p>{item.text}</p><small className="ac-muted">{item.date}</small><Link className="ac-text" to={'/product/'+encodeURIComponent(item.productId)}>مشاهده محصول و ویرایش نظر</Link></article>)}</div>:<AccountEmpty icon="reviews" title="هنوز نظری ثبت نکرده‌اید" description="از صفحه جزئیات محصول می‌توانید نظر خود را ثبت کنید." to="/shop" action="مشاهده محصولات"/>}</>
}
export function AccountWallet(){
  const paid=useDemoOrders().filter(item=>item.status==='demo-paid')
  return <><AccountHeading title="کیف پول و تراکنش‌ها"/><section className="ac-panel ac-welcome"><div><h2>کیف پول</h2><p>سرویس کیف پول واقعی هنوز متصل نیست؛ شارژ یا برداشت وجه در نسخه نمایشی امکان‌پذیر نیست.</p></div><AccountIcon name="wallet"/></section><h2 className="ac-subtitle">تراکنش‌های آزمایشی</h2>{paid.length?<div className="ac-order-list">{paid.map(item=><Link className="ac-panel ac-order-row" key={item.id} to={'/account/orders/'+item.id}><AccountIcon name="wallet"/><div><strong dir="ltr">{item.transactionId}</strong><small>{date(item.paidAt)}</small></div><span className="ac-order-status">موفق (نمونه)</span><strong>{money(item.total)}</strong><Chevron direction="left"/></Link>)}</div>:<AccountEmpty icon="wallet" title="تراکنشی وجود ندارد" description="نتیجه پرداخت‌های آزمایشی موفق در این بخش نمایش داده می‌شود."/>}</>
}
export function AccountCustomOrders(){
  return <><AccountHeading title="سفارش‌های ساخت"/><AccountEmpty icon="custom" title="درخواستی برای ساخت ثبت نشده است" description="ثبت درخواست سفارشی، بررسی قیمت و تأیید کارشناس به اتصال سرویس سفارش ساخت نیاز دارد و در این نسخه فعال نیست." to="/shop" action="مشاهده محصولات"/></>
}
