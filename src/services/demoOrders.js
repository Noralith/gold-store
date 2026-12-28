import createDemoStore from './createDemoStore.js'
import { resolveCart, cartSignature } from '../data/cartPricing.js'
import { consumeDemoCartLines } from './demoCart.js'
import { paymentAllowed } from '../data/checkoutOptions.js'
import { getDemoSession } from './demoAuth.js'

export const orderStore = createDemoStore('gold-store.demo.orders.v1', [])
export const PAYMENT_WINDOW_MS = 5 * 60 * 1000
const activeOrders = () => orderStore.read().filter(order => order && typeof order.id==='string' && Array.isArray(order.lines))

export function getDemoOrder(id, snapshot) {
  return orderStore.read(snapshot).find(order => order?.id===id && Array.isArray(order.lines)) ?? null
}
function replaceOrder(order) {
  orderStore.write([order,...activeOrders().filter(item=>item.id!==order.id)])
  return order
}
function requireSession() { if (!getDemoSession()) throw new Error('ابتدا وارد حساب آزمایشی شوید.') }

export function createDemoOrder({ expectedSignature, delivery, payment, confirmed, identityMatched }, now = Date.now()) {
  requireSession()
  if (!confirmed || !paymentAllowed(payment,delivery)) throw new Error('اطلاعات سفارش را کامل و تأیید کنید.')
  if (payment==='online' && !identityMatched) throw new Error('تطابق هویتی آزمایشی تأیید نشده است.')
  const cart = resolveCart()
  if (!cart.canCheckout) throw new Error('سبد خرید خالی یا دارای محصول ناموجود است.')
  const signature = cartSignature(cart)
  if (signature!==expectedSignature) throw new Error('سبد خرید یا قیمت نمونه تغییر کرده است. اطلاعات را مجدداً بررسی کنید.')
  const pending = activeOrders().find(order=>order.signature===signature &&
    order.status==='pending-payment' && order.delivery===delivery && order.payment===payment && order.expiresAt>now)
  if (pending) return pending
  // Only selection and sample pricing are saved, not the entered address, phone, or identity.
  const order = {
    id: 'GS-' + (globalThis.crypto?.randomUUID?.() ?? `${now}-${Math.random().toString(36).slice(2)}`).slice(0,12),
    createdAt: now, expiresAt: payment==='online' ? now + PAYMENT_WINDOW_MS : null,
    signature, delivery, payment, total: cart.total, subtotal: cart.subtotal, discount: cart.discount,
    lines: cart.rows.map(row=>({ id:row.id, productId:row.productId, title:row.product.title,
      image:row.image, size:row.size, weight:row.weight, quantity:row.quantity, unitPrice:row.unitPrice,total:row.total })),
    status: payment==='online' ? 'pending-payment' : payment==='transfer' ? 'awaiting-review' : 'awaiting-in-person',
    demo: true,
  }
  replaceOrder(order)
  if (payment!=='online') consumeDemoCartLines(order.lines)
  return order
}

export function finishDemoPayment(id, outcome, now = Date.now()) {
  requireSession()
  const order = getDemoOrder(id)
  if (!order) throw new Error('سفارش آزمایشی یافت نشد.')
  // Idempotent: a completed transaction cannot be repeated.
  if (order.status!=='pending-payment') return order
  if (now>=order.expiresAt) return replaceOrder({ ...order,status:'expired' })
  if (outcome==='expired') throw new Error('مهلت پرداخت هنوز پایان نیافته است.')
  if (outcome!=='success') return replaceOrder({ ...order,status:'failed' })
  const cart = resolveCart()
  const valid = order.lines.every(line=>cart.rows.some(row=>row.id===line.id && row.available && row.quantity>=line.quantity))
  if (!valid) return replaceOrder({ ...order,status:'failed',failureReason:'موجودی یا تعداد سبد تغییر کرده است.' })
  const paid = replaceOrder({ ...order,status:'demo-paid',paidAt:now,transactionId:`DEMO-${order.id}` })
  consumeDemoCartLines(paid.lines)
  return paid
}

export const orderStatus = {
  'pending-payment':'در انتظار پرداخت آزمایشی',
  'demo-paid':'پرداخت آزمایشی موفق',
  failed:'پرداخت آزمایشی ناموفق',
  expired:'مهلت پرداخت منقضی شده',
  'awaiting-review':'در انتظار بررسی پرداخت',
  'awaiting-in-person':'در انتظار پرداخت حضوری',
}
