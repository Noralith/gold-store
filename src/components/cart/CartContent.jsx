import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useDemoCart from '../../hooks/useDemoCart.js'
import { money, number } from '../../data/cartPricing.js'
import { productDetail } from '../../data/productDetail.js'
import { DEMO_VARIANT_LIMIT, setDemoCartQuantity, removeDemoCartLine, changeDemoCartVariant } from '../../services/demoCart.js'
import CartIcon from './CartIcons.jsx'

function PriceRefresh({ onRefresh }) {
  const [expiresAt,setExpiresAt] = useState(()=>Date.now()+60_000)
  const [now,setNow] = useState(()=>Date.now())
  useEffect(()=>{
    const timer = setInterval(()=>setNow(Date.now()),1000)
    return ()=>clearInterval(timer)
  },[])
  const seconds = Math.max(0,Math.ceil((expiresAt-now)/1000))
  function refresh() { const time=Date.now();setNow(time);setExpiresAt(time+60_000);onRefresh() }
  return (
    <div className="gs-cart-rate">
      <button type="button" onClick={refresh} aria-label="بازخوانی قیمت‌های آزمایشی" title="بازخوانی قیمت‌های آزمایشی">
        <CartIcon name="refresh"/><span dir="ltr">{String(Math.floor(seconds/60)).padStart(2,'0')}:{String(seconds%60).padStart(2,'0')}</span>
      </button>
      <span>{seconds===0?'بازخوانی قیمت نمونه':'نرخ طلا: اطلاعات نمایشی'}</span>
    </div>
  )
}

function VariantEditor({ row, onError }) {
  const detail = productDetail(row.product)
  if (detail.sizes.length<2 && detail.weights.length<2) return null
  function save(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const size = detail.sizes.length ? String(fields.get('size')) : ''
    const weight = detail.weights.length>1 ? Number(fields.get('weight')) : row.weight
    if ((detail.sizes.length && !detail.sizes.includes(size)) || !detail.weights.includes(weight)) {
      onError('تنوع انتخابی معتبر نیست.');return
    }
    try { changeDemoCartVariant(row.id,row.product,size,weight);onError('') }
    catch (err) { onError(err.message) }
  }
  return (
    <details className="gs-cart-variant">
      <summary>تغییر انتخاب <CartIcon name="down"/></summary>
      <form onSubmit={save}>
        {detail.sizes.length>0 && <label>سایز<select name="size" defaultValue={row.size}>{detail.sizes.map(size=><option key={size}>{size}</option>)}</select></label>}
        {detail.weights.length>1 && <label>وزن<select name="weight" defaultValue={row.weight}>{detail.weights.map(weight=><option key={weight} value={weight}>{number(weight)} گرم</option>)}</select></label>}
        <button type="submit" className="gs-small-button">ذخیره</button>
      </form>
    </details>
  )
}

function CartRow({ row, onNavigate, onError }) {
  const productLink = row.product ? `/product/${encodeURIComponent(row.productId)}` : '/shop'
  const title = row.product?.title ?? 'محصول حذف‌شده'
  function change(quantity) {
    try { setDemoCartQuantity(row.id,quantity);onError('') }
    catch(err) { onError(err.message) }
  }
  return (
    <article className="gs-cart-row">
      <Link to={productLink} onClick={onNavigate} className="gs-cart-image" aria-label={`مشاهده ${title}`}>
        {row.image?<img src={row.image} alt={title}/>:<CartIcon name="cart"/>}
      </Link>
      <div className="gs-cart-info">
        <Link to={productLink} onClick={onNavigate} className="gs-cart-title">{title}</Link>
        {row.available?<strong>{money(row.total)} تومان</strong>:<strong className="gs-cart-unavailable">ناموجود یا انتخاب نامعتبر</strong>}
        {row.valid && <p className="gs-cart-spec">{row.size && <>سایز {row.size} · </>}{number(row.weight)} گرم</p>}
        <div className="gs-cart-line-controls">
          <div className="gs-cart-qty">
            <button type="button" aria-label={`افزایش تعداد ${title}`} disabled={!row.available||row.quantity>=DEMO_VARIANT_LIMIT} onClick={()=>change(row.quantity+1)}>+</button>
            <span aria-live="polite">{Number.isInteger(row.quantity)?number(row.quantity):'—'}</span>
            <button type="button" aria-label={`کاهش تعداد ${title}`} disabled={!row.available||row.quantity<=1} onClick={()=>change(row.quantity-1)}>−</button>
          </div>
          {row.available && <VariantEditor row={row} onError={onError}/>}
        </div>
      </div>
      <button type="button" className="gs-cart-remove" aria-label={`حذف ${title}`} onClick={()=>{removeDemoCartLine(row.id);onError('')}}><CartIcon name="trash"/></button>
    </article>
  )
}

export default function CartContent({ onClose, drawer=false }) {
  const cart = useDemoCart()
  const [error,setError] = useState('')
  const [,refreshCatalog] = useState(0)
  return (
    <div className={`gs-cart-content ${drawer?'gs-cart-drawer-content':''}`}>
      <header className="gs-cart-heading">
        <h1 id={drawer?'gs-drawer-title':undefined} className="gs-dot-title">سبد خرید</h1>
        {drawer && <button className="gs-cart-close" type="button" aria-label="بستن سبد خرید" onClick={onClose}><CartIcon name="close"/></button>}
      </header>
      <PriceRefresh onRefresh={()=>refreshCatalog(value=>value+1)}/>
      {error && <p role="alert" className="gs-error">{error}</p>}
      <div className="gs-cart-list">
        {cart.rows.length ? cart.rows.map(row=><CartRow key={row.id} row={row} onNavigate={onClose} onError={setError}/>) : (
          <div className="gs-cart-empty"><CartIcon name="cart"/><h2>سبد خرید شما خالی است</h2><p>محصول مورد علاقه‌تان را از فروشگاه انتخاب کنید.</p><Link className="gs-button gs-outline" to="/shop" onClick={onClose}>مشاهده فروشگاه</Link></div>
        )}
      </div>
      <footer className="gs-cart-footer">
        {cart.discount>0 && <div className="gs-totals-line gs-muted"><span>تخفیف محصولات:</span><span>{money(cart.discount)} تومان</span></div>}
        <div className="gs-totals-line"><span>مبلغ پرداختی:</span><strong aria-live="polite">{money(cart.total)} تومان</strong></div>
        <p className="gs-muted">قیمت‌ها نمونه هستند. هزینه ارسال هنگام تحویل پرداخت می‌شود.</p>
        {cart.rows.length>0 && !cart.canCheckout && <p className="gs-error">برای تکمیل خرید، محصولات ناموجود یا نامعتبر را حذف کنید.</p>}
        {cart.canCheckout ? <Link className="gs-button gs-cart-complete" to="/checkout" onClick={onClose}>تکمیل خرید <CartIcon name="left"/></Link> :
          <button type="button" className="gs-button gs-cart-complete" disabled>تکمیل خرید</button>}
      </footer>
    </div>
  )
}
