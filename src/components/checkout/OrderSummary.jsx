import { money, number } from '../../data/cartPricing.js'
import CartIcon from '../cart/CartIcons.jsx'

export default function OrderSummary({ cart, delivery, showProducts=true, title='خلاصه سفارش' }) {
  const rows=cart.rows ?? cart.lines ?? []
  return (
    <aside className="gs-checkout-summary gs-panel">
      <h2 className="gs-dot-title">{title}</h2>
      {showProducts && <div className="gs-summary-products">
        {rows.map(row=><div className="gs-summary-product" key={row.id}>
          <div className="gs-summary-image">{row.image?<img src={row.image} alt={row.product?.title??row.title??'محصول'}/>:<CartIcon name="cart"/>}</div>
          <div><p>{row.product?.title??row.title??'محصول'}</p><small>{row.size&&<>سایز {row.size} · </>}{number(row.weight)} گرم · {number(row.quantity)} عدد</small><strong>{money(row.total)} تومان</strong></div>
        </div>)}
      </div>}
      <div className="gs-summary-totals">
        <div className="gs-totals-line"><span>جمع قیمت محصولات</span><strong>{money(cart.subtotal)} تومان</strong></div>
        {cart.discount>0&&<div className="gs-totals-line"><span>تخفیف محصولات</span><span>{money(cart.discount)} تومان</span></div>}
        <div className="gs-totals-line"><span>هزینه ارسال</span><span>{delivery==='pickup'?'دریافت حضوری':'پرداخت هنگام تحویل'}</span></div>
        <div className="gs-totals-line gs-grand-total"><span>مبلغ سفارش</span><strong>{money(cart.total)} تومان</strong></div>
      </div>
      <p className="gs-muted">مبالغ از کاتالوگ آزمایشی محاسبه شده‌اند.</p>
    </aside>
  )
}
