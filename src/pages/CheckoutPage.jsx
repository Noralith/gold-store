import { useState } from 'react'
import ProvinceCityFields from '../components/address/ProvinceCityFields.jsx'
import { validLocation } from '../data/locationOptions.js'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import CartIcon from '../components/cart/CartIcons.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'
import useDemoAuth from '../hooks/useDemoAuth.js'
import { useDemoAddresses } from '../hooks/useDemoAccount.js'
import { addressToDraft } from '../services/demoAccount.js'
import useDemoCart from '../hooks/useDemoCart.js'
import { cartSignature } from '../data/cartPricing.js'
import { deliveryOptions,paymentOptions,labelOf,paymentAllowed } from '../data/checkoutOptions.js'
import { createDemoOrder } from '../services/demoOrders.js'
import { normalizeDigits,validDemoMobile } from '../services/demoAuth.js'
import '../styles/checkout.css'

const steps=['اطلاعات تحویل','روش پرداخت','تأیید نهایی']
const blank={name:'',mobile:'',province:'',city:'',address:'',postal:''}
const sample={name:'خریدار نمونه',mobile:'09120000000',province:'فارس',city:'شیراز',address:'خیابان نمونه، پلاک ۱',postal:'0000000000'}

function ShippingForm({ draft, setDraft, delivery, setDelivery, onNext, error }) {
  const addresses=useDemoAddresses()
  function field(key,value) { setDraft(old=>({...old,[key]:value})) }
  return (
    <form className="gs-form" onSubmit={onNext}>
      <div className="gs-section-title"><h2>اطلاعات دریافت سفارش</h2><button type="button" className="gs-text-button" onClick={()=>setDraft(sample)}>پر کردن اطلاعات نمونه</button></div>
      <p className="gs-muted">برای تست فقط از اطلاعات ساختگی استفاده کنید؛ این اطلاعات شخصی در سفارش ذخیره نمی‌شوند.</p>
      {addresses.length>0&&<fieldset className="gs-option-list">
        <legend>انتخاب آدرس ذخیره‌شده</legend>
        {addresses.map(item=>{
          const values=addressToDraft(item)
          const selected=Object.entries(values).every(([key,value])=>draft[key]===value)
          return <button type="button" key={item.id} className={'gs-option'+(selected?' gs-option-active':'')} aria-pressed={selected} onClick={()=>setDraft(values)}><span><strong>{item.label}{item.isDefault?' (پیش‌فرض)':''}</strong><small>{item.city}، {item.address}</small></span><CartIcon name={selected?'check':'left'}/></button>
        })}
        <Link className="gs-text-button" to="/account/addresses">مدیریت آدرس‌ها</Link>
      </fieldset>}
      <fieldset className="gs-fields-grid">
        <label>نام و نام خانوادگی<input value={draft.name} onChange={event=>field('name',event.target.value)} required placeholder="نام گیرنده نمونه"/></label>
        <label>شماره تماس نمونه<input type="tel" inputMode="numeric" dir="ltr" autoComplete="off" maxLength={11} value={draft.mobile} onChange={event=>field('mobile',normalizeDigits(event.target.value).replace(/\D/g,''))} required placeholder="09120000000"/></label>
      </fieldset>
      <fieldset className="gs-option-list">
        <legend>روش تحویل</legend>
        {deliveryOptions.map(option=><label key={option.id} className={`gs-option ${delivery===option.id?'gs-option-active':''}`}><input type="radio" name="delivery" checked={delivery===option.id} onChange={()=>setDelivery(option.id)}/><span><strong>{option.title}</strong><small>{option.description}</small></span></label>)}
      </fieldset>
      {delivery!=='pickup'&&<fieldset className="gs-fields-grid">
        <legend>آدرس دریافت</legend>
        <ProvinceCityFields draft={draft} setDraft={setDraft}/>
        <label className="gs-span-2">نشانی کامل<textarea rows={3} required value={draft.address} onChange={event=>field('address',event.target.value)}/></label>
        <label>کد پستی نمونه<input required dir="ltr" inputMode="numeric" maxLength={10} value={draft.postal} onChange={event=>field('postal',normalizeDigits(event.target.value).replace(/\D/g,''))}/></label>
      </fieldset>}
      {error&&<p role="alert" className="gs-error">{error}</p>}
      <button type="submit" className="gs-button gs-next">ادامه <CartIcon name="left"/></button>
    </form>
  )
}
function PaymentForm({ delivery,payment,setPayment,onNext,onBack }) {
  return (
    <form className="gs-form" onSubmit={onNext}>
      <h2>روش پرداخت سفارش</h2>
      <p className="gs-muted">هیچ وجه واقعی دریافت نمی‌شود. گزینه‌ها فقط فرایندهای تعریف‌شده پروژه را نمایش می‌دهند.</p>
      <fieldset className="gs-option-list">
        {paymentOptions.map(option=>{
          const allowed=paymentAllowed(option.id,delivery)
          return <label key={option.id} className={`gs-option ${payment===option.id?'gs-option-active':''} ${!allowed?'gs-option-disabled':''}`}><input type="radio" name="payment" checked={payment===option.id} disabled={!allowed} onChange={()=>setPayment(option.id)}/><span><strong>{option.title}</strong><small>{allowed?option.description:'فقط در صورت انتخاب دریافت حضوری.'}</small></span></label>
        })}
      </fieldset>
      <div className="gs-form-actions"><button type="button" className="gs-button gs-outline" onClick={onBack}><CartIcon name="right"/> مرحله قبل</button><button type="submit" className="gs-button" disabled={!paymentAllowed(payment,delivery)}>بررسی سفارش <CartIcon name="left"/></button></div>
    </form>
  )
}
function Confirmation({ draft,delivery,payment,confirmed,setConfirmed,identity,setIdentity,changed,onReview,onSubmit,onBack,error }) {
  return (
    <form className="gs-form" onSubmit={onSubmit}>
      <h2>بررسی و تأیید نهایی</h2>
      <dl className="gs-confirm-details">
        <div><dt>گیرنده</dt><dd>{draft.name}</dd></div><div><dt>تماس نمونه</dt><dd dir="ltr">{draft.mobile}</dd></div>
        <div><dt>روش تحویل</dt><dd>{labelOf(deliveryOptions,delivery)}</dd></div>
        {delivery!=='pickup'&&<div><dt>نشانی نمونه</dt><dd>{draft.province}، {draft.city}، {draft.address}</dd></div>}
        <div><dt>روش پرداخت</dt><dd>{labelOf(paymentOptions,payment)}</dd></div>
      </dl>
      {payment==='online'&&<fieldset className="gs-identity">
        <legend>تطبیق هویت پیش از درگاه (نمایشی)</legend>
        <p>در نسخه واقعی کد ملی و مالکیت کارت توسط سرویس مجاز بررسی خواهند شد. اینجا فقط نتیجه شبیه‌سازی می‌شود؛ کد ملی یا شماره کارت واقعی وارد نکنید.</p>
        <div className="gs-form-actions"><button type="button" className="gs-button gs-outline" aria-pressed={identity==='matched'} onClick={()=>setIdentity('matched')}>تطابق موفق نمونه</button><button type="button" className="gs-button gs-outline" aria-pressed={identity==='failed'} onClick={()=>setIdentity('failed')}>عدم تطابق نمونه</button></div>
        {identity==='matched'&&<p className="gs-success-text"><CartIcon name="check"/> تطابق آزمایشی تأیید شد.</p>}
        {identity==='failed'&&<p role="alert" className="gs-error">عدم تطابق آزمایشی؛ ورود به درگاه امکان‌پذیر نیست.</p>}
      </fieldset>}
      {changed&&<div className="gs-warning"><p>سبد خرید یا قیمت نمونه تغییر کرده است. مبلغ جدید را دوباره بررسی کنید.</p><button type="button" className="gs-text-button" onClick={onReview}>تأیید بازبینی قیمت</button></div>}
      <label className="gs-confirm-check"><input type="checkbox" checked={confirmed} onChange={event=>setConfirmed(event.target.checked)}/> اطلاعات و مبلغ نمایشی سفارش را بررسی و تأیید می‌کنم.</label>
      {error&&<p role="alert" className="gs-error">{error}</p>}
      <div className="gs-form-actions"><button type="button" className="gs-button gs-outline" onClick={onBack}><CartIcon name="right"/> مرحله قبل</button><button type="submit" className="gs-button" disabled={!confirmed||changed||(payment==='online'&&identity!=='matched')}>{payment==='online'?'ورود به درگاه آزمایشی':'ثبت سفارش آزمایشی'} <CartIcon name="left"/></button></div>
    </form>
  )
}

function CheckoutFlow() {
  const cart=useDemoCart()
  const navigate=useNavigate()
  const [step,setStep]=useState(1)
  const [draft,setDraft]=useState(blank)
  const [delivery,setDelivery]=useState('post')
  const [payment,setPayment]=useState('online')
  const [confirmed,setConfirmed]=useState(false)
  const [identity,setIdentity]=useState('')
  const [reviewSignature,setReviewSignature]=useState('')
  const [error,setError]=useState('')
  const signature=cartSignature(cart)
  if(!cart.canCheckout) return <Container className="gs-checkout-page"><div className="gs-panel gs-flow-empty"><h1>امکان تکمیل خرید وجود ندارد</h1><p>سبد خرید خالی است یا محصولی ناموجود یا نامعتبر دارد.</p><Link className="gs-button" to="/cart"><CartIcon name="right"/> بازگشت به سبد خرید</Link></div></Container>
  function go(next) { setError('');setStep(next);setConfirmed(false);window.scrollTo({top:0,behavior:'instant'}) }
  function shipNext(event){
    event.preventDefault()
    if(!draft.name.trim()||!validDemoMobile(draft.mobile)){setError('نام و شماره تماس نمونه معتبر وارد کنید.');return}
    if(delivery!=='pickup'&&!validLocation(draft.province,draft.city)){setError('استان و شهر معتبر را از فهرست انتخاب کنید.');return}
    if(delivery!=='pickup'&&(!draft.province.trim()||!draft.city.trim()||!draft.address.trim()||!/^\d{10}$/.test(draft.postal))){setError('نشانی و کد پستی نمونه را کامل کنید.');return}
    go(2)
  }
  function paymentNext(event){event.preventDefault();setReviewSignature(signature);setIdentity('');go(3)}
  function changeDelivery(value){setDelivery(value);if(!paymentAllowed(payment,value))setPayment('online')}
  function submit(event){
    event.preventDefault()
    try {
      const order=createDemoOrder({expectedSignature:reviewSignature,delivery,payment,confirmed,identityMatched:identity==='matched'})
      navigate(`/checkout/${order.status==='pending-payment'?'pay':'result'}/${order.id}`,{replace:true})
    } catch(err){setError(err.message)}
  }
  return (
    <Container className="gs-checkout-page">
      <Link to="/cart" className="gs-back"><CartIcon name="right"/> بازگشت به سبد خرید</Link>
      <h1 className="gs-page-title">تسویه حساب</h1>
      <nav className="gs-steps" aria-label="مراحل تکمیل سفارش">{steps.map((text,i)=><div key={text} className={`gs-step ${step===i+1?'gs-step-active':step>i+1?'gs-step-done':''}`} aria-current={step===i+1?'step':undefined}><span>{step>i+1?<CartIcon name="check"/>:(i+1).toLocaleString('fa-IR')}</span><strong>{text}</strong></div>)}</nav>
      <div className="gs-checkout-columns">
        <section className="gs-panel gs-step-panel">
          {step===1&&<ShippingForm draft={draft} setDraft={setDraft} delivery={delivery} setDelivery={changeDelivery} onNext={shipNext} error={error}/>}
          {step===2&&<PaymentForm delivery={delivery} payment={payment} setPayment={setPayment} onNext={paymentNext} onBack={()=>go(1)}/>}
          {step===3&&<Confirmation draft={draft} delivery={delivery} payment={payment} confirmed={confirmed} setConfirmed={setConfirmed} identity={identity} setIdentity={setIdentity} changed={signature!==reviewSignature} onReview={()=>{setReviewSignature(signature);setConfirmed(false)}} onSubmit={submit} onBack={()=>go(2)} error={error}/>}
        </section>
        <OrderSummary cart={cart} delivery={delivery}/>
      </div>
    </Container>
  )
}
export default function CheckoutPage(){
  const signedIn=useDemoAuth()
  return signedIn?<CheckoutFlow/>:<Navigate to="/login?next=%2Fcheckout" replace/>
}
