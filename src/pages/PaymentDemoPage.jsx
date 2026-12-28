import { useEffect,useState } from 'react'
import { Link,Navigate,useNavigate,useParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import CartIcon from '../components/cart/CartIcons.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'
import useDemoAuth from '../hooks/useDemoAuth.js'
import {useDemoOrder} from '../hooks/useDemoOrders.js'
import {finishDemoPayment} from '../services/demoOrders.js'
import {money} from '../data/cartPricing.js'
import '../styles/checkout.css'

function DemoGateway({order}) {
  const navigate=useNavigate()
  const [now,setNow]=useState(()=>Date.now())
  const [error,setError]=useState('')
  const [processing,setProcessing]=useState(false)
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer)},[])
  const seconds=Math.max(0,Math.ceil((order.expiresAt-now)/1000))
  const time=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`
  function finish(outcome) {
    if(processing)return
    setProcessing(true)
    try {const result=finishDemoPayment(order.id,outcome);navigate(`/checkout/result/${result.id}`,{replace:true})}
    catch(err){setError(err.message);setProcessing(false)}
  }
  if(order.status!=='pending-payment') return <Navigate to={`/checkout/result/${order.id}`} replace/>
  return (
    <Container className="gs-checkout-page">
      <h1 className="gs-page-title">درگاه پرداخت آزمایشی</h1>
      <div className="gs-checkout-columns">
        <section className="gs-panel gs-gateway">
          <div className="gs-gateway-icon"><CartIcon name="clock"/></div>
          <h2>مهلت پرداخت نمونه</h2>
          <p className="gs-clock" dir="ltr">{time}</p>
          <p>مبلغ تثبیت‌شده آزمایشی: <strong>{money(order.total)} تومان</strong></p>
          <p className="gs-warning">این شبیه‌ساز درگاه بانکی نیست. هیچ اطلاعات بانکی یا وجه واقعی دریافت نمی‌شود.</p>
          {seconds>0?<><button type="button" disabled={processing} className="gs-button" onClick={()=>finish('success')}>شبیه‌سازی پرداخت موفق <CartIcon name="check"/></button><button type="button" disabled={processing} className="gs-button gs-outline" onClick={()=>finish('failed')}>شبیه‌سازی پرداخت ناموفق</button></>:<><p role="status">مهلت پرداخت به پایان رسیده است.</p><button type="button" className="gs-button" onClick={()=>finish('expired')}>بازگشت و محاسبه مجدد قیمت</button></>}
          {error&&<p role="alert" className="gs-error">{error}</p>}
        </section>
        <OrderSummary cart={order} delivery={order.delivery} title="سفارش نمونه"/>
      </div>
    </Container>
  )
}
export default function PaymentDemoPage(){
  const {id}=useParams()
  const signedIn=useDemoAuth()
  const order=useDemoOrder(id)
  if(!signedIn)return <Navigate to={`/login?next=${encodeURIComponent('/checkout/pay/'+id)}`} replace/>
  if(!order)return <Container className="gs-checkout-page"><section className="gs-panel gs-flow-empty"><h1>سفارش آزمایشی یافت نشد</h1><Link className="gs-button" to="/cart">بازگشت به سبد خرید</Link></section></Container>
  return <DemoGateway key={order.id} order={order}/>
}
