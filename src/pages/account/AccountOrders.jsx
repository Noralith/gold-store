import { useState } from 'react'
import { Link,useParams } from 'react-router-dom'
import ActionLink from '../../components/ui/ActionLink.jsx'
import Chevron from '../../components/ui/Chevron.jsx'
import { AccountHeading,AccountEmpty,OrderList,OrderBadge,money,date,number } from '../../components/account/AccountUI.jsx'
import { useDemoOrder,useDemoOrders } from '../../hooks/useDemoOrders.js'
import { useAccountClock } from '../../hooks/useDemoAccount.js'
import { effectiveStatus } from '../../services/demoAccount.js'
import { deliveryOptions,paymentOptions,labelOf } from '../../data/checkoutOptions.js'

const filters=[['all','همه'],['pending','در انتظار پرداخت'],['paid','پرداخت موفق'],['other','سایر وضعیت‌ها']]
function matches(order,filter,now) {
  const status=effectiveStatus(order,now)
  return filter==='all'||(filter==='pending'&&status==='pending-payment')||(filter==='paid'&&status==='demo-paid')||(filter==='other'&&!['pending-payment','demo-paid'].includes(status))
}
export function AccountOrders() {
  const orders=useDemoOrders()
  const now=useAccountClock()
  const [filter,setFilter]=useState('all')
  const visible=orders.filter(order=>matches(order,filter,now))
  return <><AccountHeading title="سفارش‌های من"/><div className="ac-tabs" aria-label="فیلتر سفارش‌ها">{filters.map(([id,label])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div>{visible.length?<OrderList orders={visible} now={now}/>:<AccountEmpty title={orders.length?'سفارشی با این وضعیت وجود ندارد':'هنوز سفارشی ثبت نکرده‌اید'} description={orders.length?'فیلتر دیگری را انتخاب کنید.':'پس از ثبت خرید آزمایشی، جزئیات سفارش در اینجا نمایش داده می‌شود.'} to={orders.length?undefined:'/shop'} action="مشاهده محصولات"/>}</>
}
export function AccountOrderDetail() {
  const {id}=useParams()
  const order=useDemoOrder(id)
  const now=useAccountClock()
  if(!order)return <><AccountHeading title="جزئیات سفارش"/><AccountEmpty title="سفارش یافت نشد" description="این شماره سفارش در داده‌های آزمایشی مرورگر وجود ندارد." to="/account/orders" action="بازگشت به سفارش‌ها"/></>
  const status=effectiveStatus(order,now)
  return <>
    <AccountHeading title="جزئیات سفارش"><Link className="ac-back" to="/account/orders"><Chevron direction="right"/> بازگشت به سفارش‌ها</Link></AccountHeading>
    <section className="ac-panel ac-detail"><div className="ac-section-heading"><strong dir="ltr">{order.id}</strong><OrderBadge order={order} now={now}/></div>
      <dl className="ac-detail-grid"><div><dt>تاریخ ثبت</dt><dd>{date(order.createdAt)}</dd></div><div><dt>روش تحویل</dt><dd>{labelOf(deliveryOptions,order.delivery)}</dd></div><div><dt>روش پرداخت</dt><dd>{labelOf(paymentOptions,order.payment)}</dd></div><div><dt>شناسه تراکنش</dt><dd dir="ltr">{order.transactionId??'—'}</dd></div></dl>
      {status==='pending-payment'&&<ActionLink to={'/checkout/pay/'+order.id}>ادامه پرداخت آزمایشی</ActionLink>}
      {['failed','expired'].includes(status)&&<ActionLink to="/cart">بازگشت به سبد خرید</ActionLink>}
    </section>
    <section className="ac-panel ac-detail"><h2>محصولات سفارش</h2><div className="ac-lines">{order.lines.map((line,index)=><div className="ac-line" key={line.id??index}><Link to={'/product/'+encodeURIComponent(line.productId)} className="ac-line-picture">{line.image?<img src={line.image} alt={line.title}/>:<span>تصویر</span>}</Link><div><Link to={'/product/'+encodeURIComponent(line.productId)}><strong>{line.title}</strong></Link><small>{[line.size&&'سایز '+number(line.size),line.weight&&'وزن '+number(line.weight)+' گرم','تعداد '+number(line.quantity)].filter(Boolean).join(' | ')}</small></div><strong>{money(line.total)}</strong></div>)}</div><dl className="ac-total"><div><dt>جمع محصولات</dt><dd>{money(order.subtotal)}</dd></div><div><dt>تخفیف</dt><dd>{money(order.discount)}</dd></div><div><dt>مبلغ سفارش</dt><dd>{money(order.total)}</dd></div></dl><p className="ac-muted">هزینه ارسال در صورت ارسال، هنگام تحویل با مشتری است. نشانی گیرنده و اطلاعات هویتی در سابقه سفارش نمایشی ذخیره نمی‌شوند.</p></section>
  </>
}
