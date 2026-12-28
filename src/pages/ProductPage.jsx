import { useState, useSyncExternalStore } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import ProductGallery from '../components/product/ProductGallery.jsx'
import ProductReviews from '../components/product/ProductReviews.jsx'
import RelatedProducts from '../components/product/RelatedProducts.jsx'
import useFavorite from '../hooks/useFavorite.js'
import useCartDrawer from '../hooks/useCartDrawer.js'
import { catalog, genders, shopCategories } from '../data/shopCatalog.js'
import { demoVariantPrice, findProduct, productDetail } from '../data/productDetail.js'
import { addToDemoCart, DEMO_VARIANT_LIMIT } from '../services/demoCart.js'
import { compareStore, toggleComparison } from '../services/demoCompare.js'
import '../styles/product.css'
import '../styles/shop.css'

const fa = n => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(n)

function DetailSection({ title, children, open = false }) {
  return (
    <details className="pd-details" open={open || undefined}>
      <summary><span className="pd-dot-title">{title}</span><span className="pd-detail-chevron" aria-hidden="true">⌄</span></summary>
      <div className="pd-detail-content">{children}</div>
    </details>
  )
}

function ComparePanel({ ids, onClose }) {
  const items = ids.map(id=>catalog.find(item=>item.id===id)).filter(Boolean)
  return (
    <div className="pd-compare-panel">
      <div className="pd-inline"><h2>مقایسه محصولات نمونه</h2><button className="pd-text-button" type="button" onClick={onClose}>بستن</button></div>
      {items.length ? <div className="pd-compare-scroll"><table>
        <thead><tr><th>مشخصات</th>{items.map(item=><th key={item.id}><Link to={`/product/${item.id}`}>{item.title}</Link><button type="button" className="pd-text-button" onClick={()=>toggleComparison(item.id)}>حذف</button></th>)}</tr></thead>
        <tbody>
          <tr><th>قیمت نمونه</th>{items.map(item=><td key={item.id}>{fa(item.price)} تومان</td>)}</tr>
          <tr><th>وزن</th>{items.map(item=><td key={item.id}>{fa(item.weight)} گرم</td>)}</tr>
          <tr><th>اجرت</th>{items.map(item=><td key={item.id}>{fa(item.fee)}٪</td>)}</tr>
          <tr><th>موجودی</th>{items.map(item=><td key={item.id}>{item.available?'موجود':'ناموجود'}</td>)}</tr>
        </tbody>
      </table></div> : <p>محصولی برای مقایسه انتخاب نشده است.</p>}
    </div>
  )
}

function ProductView({ product }) {
  const detail = productDetail(product)
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const size = detail.sizes.includes(params.get('size')) ? params.get('size') : detail.defaultSize
  const parsedWeight = Number(params.get('weight'))
  const weight = detail.weights.includes(parsedWeight) ? parsedWeight : detail.weights[0]
  const [quantity,setQuantity] = useState(1)
  const [message,setMessage] = useState('')
  const [error,setError] = useState('')
  const [showCompare,setShowCompare] = useState(false)
  const [shareUrl,setShareUrl] = useState('')
  const [favorite,toggleFavorite] = useFavorite(product.id)
  const openCart = useCartDrawer()
  const compareSnapshot = useSyncExternalStore(compareStore.subscribe,compareStore.snapshot,compareStore.emptySnapshot)
  const compareIds = compareStore.read(compareSnapshot)
  const compared = compareIds.includes(product.id)
  const price = demoVariantPrice(product,weight)
  const category = shopCategories.find(item=>item.id===product.category)?.title ?? 'زیورآلات'
  const gender = genders.find(item=>item.id===product.group)?.title ?? '—'
  const guide = detail.guideType ? `/size-guide?type=${detail.guideType}&from=${encodeURIComponent(product.id)}` : null
  const details = [
    ['کد محصول',product.id], ['وزن',`${fa(weight)} گرم`], ['اجرت',`${fa(product.fee)}٪`],
    ['عیار طلا','۱۸ (نمونه)'], ['رنگ طلا','طلایی زرد (نمونه)'], ['درخشندگی','براق (نمونه)'],
    ['ابعاد تقریبی','ثبت نشده'], ['جنسیت',gender],
  ]
  function updateVariant(key,value) {
    const next = new URLSearchParams(params)
    next.set(key,value)
    setParams(next,{replace:true})
    setMessage('')
    setError('')
  }
  function addToCart() {
    try {
      const line = addToDemoCart(product,{size,weight,quantity})
      setMessage(`${fa(quantity)} عدد به سبد خرید آزمایشی اضافه شد. تعداد این تنوع در سبد: ${fa(line.quantity)}`)
      setError('')
      openCart()
    } catch (e) { setError(e.message); setMessage('') }
  }
  function compare() {
    try { toggleComparison(product.id); setShowCompare(true); setError('') }
    catch(e) { setError(e.message) }
  }
  async function share() {
    const url = window.location.href
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable')
      await navigator.clipboard.writeText(url)
      setMessage('لینک محصول کپی شد.')
      setError('')
    } catch { setShareUrl(url) }
  }
  return (
    <Container className="pd-page">
      <div className="pd-columns">
        <ProductGallery key={product.id} title={product.title} images={detail.gallery} />
        <div className="pd-information">
          <nav className="pd-breadcrumb" aria-label="مسیر صفحه">
            <Link to="/">خانه</Link><span>‹</span><Link to="/shop">فروشگاه</Link><span>‹</span>
            <Link to={`/category/${product.category}`}>{category}</Link><span>‹</span><span aria-current="page">{product.title}</span>
          </nav>
          <div className="pd-choice-area">
            <h1>{product.title}</h1>
            <p className="pd-product-code pd-dot-title">کد محصول: <span dir="ltr">{product.id}</span></p>
            {detail.sizes.length>0 && <div className="pd-select-line">
              <label className="pd-dot-title" htmlFor="pd-size">انتخاب سایز:</label>
              <select id="pd-size" value={size} onChange={e=>updateVariant('size',e.target.value)}>{detail.sizes.map(value=><option key={value} value={value}>{/^[0-9]+$/.test(value)?fa(Number(value)):value}</option>)}</select>
              {guide && <Link className="pd-guide-link" to={guide} state={{returnSearch:location.search}}>راهنمای سایز</Link>}
            </div>}
            {detail.sizes.length===0 && guide && <Link className="pd-guide-link" to={guide} state={{returnSearch:location.search}}>راهنمای سایز</Link>}
            <div className="pd-select-line">
              <label className="pd-dot-title" htmlFor="pd-weight">انتخاب وزن:</label>
              <select id="pd-weight" value={weight} onChange={e=>updateVariant('weight',e.target.value)}>{detail.weights.map(value=><option key={value} value={value}>{fa(value)} گرم</option>)}</select>
            </div>
            <div className="pd-price"><span className="pd-dot-title">قیمت:</span><strong>{fa(price)} تومان</strong>{product.oldPrice>product.price && weight===product.weight && <del>{fa(product.oldPrice)}</del>}</div>
            <p className="pd-price-note">قیمت و مشخصات نمونه — نرخ روز متصل نیست.</p>
            {!product.available && <div className="pd-unavailable" role="status">ناموجود</div>}
            <div className="pd-buy-row">
              <div className="pd-counter" aria-label="تعداد محصول">
                <button type="button" aria-label="افزایش تعداد" disabled={!product.available || quantity>=DEMO_VARIANT_LIMIT} onClick={()=>setQuantity(v=>v+1)}>+</button>
                <span aria-live="polite">{fa(quantity)}</span>
                <button type="button" aria-label="کاهش تعداد" disabled={!product.available || quantity<=1} onClick={()=>setQuantity(v=>v-1)}>−</button>
              </div>
              <button type="button" className="pd-button pd-add" disabled={!product.available} onClick={addToCart}>{product.available?'افزودن به سبد خرید':'ناموجود'}</button>
            </div>
            <div className="pd-action-row">
              <button type="button" aria-pressed={favorite} onClick={toggleFavorite}><span aria-hidden="true">{favorite?'♥':'♡'}</span>{favorite?'حذف از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها'}</button>
              <button type="button" aria-pressed={compared} onClick={compare}><span aria-hidden="true">⇄</span>{compared?'حذف از لیست مقایسه':'افزودن به لیست مقایسه'}</button>
              <button type="button" onClick={share}><span aria-hidden="true">↗</span>اشتراک‌گذاری</button>
            </div>
            {!showCompare && compareIds.length>0 && <button className="pd-text-button" type="button" onClick={()=>setShowCompare(true)}>مشاهده مقایسه ({fa(compareIds.length)})</button>}
            {showCompare && <ComparePanel ids={compareIds} onClose={()=>setShowCompare(false)}/>}
            {shareUrl && <label className="pd-share-field">لینک محصول (قابل کپی)<input value={shareUrl} readOnly dir="ltr" onFocus={e=>e.target.select()}/></label>}
            {message && <p role="status" className="pd-message">{message}</p>}
            {error && <p role="alert" className="pd-error">{error}</p>}
          </div>
          <DetailSection title="جزئیات محصول" open>
            <dl className="pd-spec-table">{details.map(([label,value])=><div key={label}><dt>{label}:</dt><dd>{value}</dd></div>)}</dl>
          </DetailSection>
          <DetailSection title="قیمت‌گذاری">
            <p>قیمت نمایشی بر اساس وزن انتخابی تغییر می‌کند. قیمت نهایی و اجزای آن پس از اتصال به سرویس نرخ طلا و قوانین قیمت‌گذاری فروشگاه محاسبه خواهند شد.</p>
          </DetailSection>
          <DetailSection title="مرجوعی و بازگشت کالا"><p>شرایط نهایی بازگشت کالا باید توسط فروشگاه تأیید شود.</p></DetailSection>
          <DetailSection title="شرایط ارسال"><p>مطابق مستند محصول، هزینه ارسال با مشتری است و هنگام تحویل پرداخت می‌شود. جزئیات ارسال در مرحله ثبت سفارش مشخص می‌شود.</p></DetailSection>
          <DetailSection title="سؤالات متداول"><p>برای انتخاب اندازه، راهنمای سایز را بررسی کنید. اطلاعات قیمت و موجودی در این نسخه نمونه هستند.</p><Link className="pd-text-button" to="/faq">مشاهده سؤالات متداول</Link></DetailSection>
          <ProductReviews productId={product.id}/>
          <div className="pd-benefits"><span>♧ بسته‌بندی مناسب هدیه</span><span>▤ فاکتور رسمی</span><span>◇ ضمانت طلای ۱۸ عیار</span></div>
          <div className="pd-tags"><Link to={`/category/${product.category}`}>{category}</Link><Link to={`/shop?group=${product.group}`}>{gender}</Link></div>
        </div>
      </div>
      <RelatedProducts product={product}/>
    </Container>
  )
}

export default function ProductPage() {
  const {slug} = useParams()
  const product = findProduct(slug)
  return product ? <ProductView key={product.id} product={product}/> : (
    <Container className="pd-missing"><h1>محصول پیدا نشد</h1><p>این شناسه در کاتالوگ آزمایشی موجود نیست.</p><Link to="/shop" className="pd-button">بازگشت به فروشگاه</Link></Container>
  )
}
