import { Link,Navigate,useParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import CartIcon from '../components/cart/CartIcons.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'
import useDemoAuth from '../hooks/useDemoAuth.js'
import {useDemoOrder} from '../hooks/useDemoOrders.js'
import {orderStatus} from '../services/demoOrders.js'
import {labelOf,paymentOptions,deliveryOptions} from '../data/checkoutOptions.js'
import '../styles/checkout.css'

export default function PaymentResultPage(){
  const {id}=useParams()
  const order=useDemoOrder(id)
  const signedIn=useDemoAuth()
  if(!signedIn)return <Navigate to={`/login?next=${encodeURIComponent('/checkout/result/'+id)}`} replace/>
  if(!order)return <Container className="gs-checkout-page"><section className="gs-panel gs-flow-empty"><h1>سفارش آزمایشی یافت نشد</h1><Link className="gs-button" to="/cart">بازگشت به سبد خرید</Link></section></Container>
  if(order.status==='pending-payment')return <Navigate to={`/checkout/pay/${order.id}`} replace/>
  const failed=['failed','expired'].includes(order.status)
  return (
    <Container className="gs-checkout-page">
      <h1 className="gs-page-title">نتیجه ثبت سفارش</h1>
      <div className="gs-checkout-columns">
        <section className="gs-panel gs-result">
          <div className={`gs-result-icon ${failed?'gs-result-failed':''}`}><CartIcon name={failed?'close':order.status==='demo-paid'?'check':'clock'}/></div>
          <h2>{orderStatus[order.status]??'سفارش آزمایشی ثبت شد'}</h2>
          <p>{failed?'هیچ پرداخت واقعی انجام نشده است. کالاهای سبد خرید برای تلاش مجدد باقی مانده‌اند.':'سفارش نمونه در مرورگر ذخیره شد. هیچ پرداخت یا ارسال واقعی انجام نشده است.'}</p>
          {order.failureReason&&<p className="gs-error">{order.failureReason}</p>}
          <dl className="gs-confirm-details">
            <div><dt>شماره سفارش</dt><dd dir="ltr">{order.id}</dd></div>
            <div><dt>روش پرداخت</dt><dd>{labelOf(paymentOptions,order.payment)}</dd></div>
            <div><dt>روش تحویل</dt><dd>{labelOf(deliveryOptions,order.delivery)}</dd></div>
            {order.transactionId&&<div><dt>شناسه تراکنش نمونه</dt><dd dir="ltr">{order.transactionId}</dd></div>}
          </dl>
          <div className="gs-form-actions"><Link className="gs-button" to={failed?'/cart':'/shop'}>{failed?'بازگشت به سبد خرید':'ادامه خرید'} <CartIcon name="left"/></Link><Link className="gs-button gs-outline" to={'/account/orders/'+order.id}>مشاهده جزئیات سفارش <CartIcon name="left"/></Link></div>
        </section>
        <OrderSummary cart={order} delivery={order.delivery} title="جزئیات سفارش نمونه"/>
      </div>
    </Container>
  )
}
