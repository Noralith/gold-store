import createDemoStore from './createDemoStore.js'

export const cartStore = createDemoStore('gold-store.demo.cart.v1', [])
export const DEMO_VARIANT_LIMIT = 5

export function cartLineId(productId, size, weight) {
  return JSON.stringify([productId, size ?? '', Number(weight)])
}

export function addToDemoCart(product, { size, weight, quantity }) {
  if (!product?.available) throw new Error('این محصول ناموجود است.')
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > DEMO_VARIANT_LIMIT ||
    !Number.isFinite(weight) || weight <= 0) throw new Error('تعداد یا وزن انتخابی معتبر نیست.')
  const id = cartLineId(product.id, size, weight)
  const items = cartStore.read().filter(item => item && typeof item.id === 'string')
  const existing = items.find(item => item.id === id)
  const next = quantity + (existing?.quantity ?? 0)
  if (next > DEMO_VARIANT_LIMIT) throw new Error('حداکثر تعداد آزمایشی این تنوع ۵ عدد است.')
  // Store selection only; prices will be calculated from current catalog data.
  const line = { id, productId: product.id, size, weight, quantity: next }
  cartStore.write([line, ...items.filter(item => item.id !== id)])
  return line
}

// FT05: cart editing and pricing use the existing catalog, not stored prices.
export function setDemoCartQuantity(id, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > DEMO_VARIANT_LIMIT) {
    throw new Error('تعداد انتخابی باید بین ۱ تا ۵ باشد.')
  }
  const lines = cartStore.read().filter(item => item && typeof item.id === 'string')
  if (!lines.some(line => line.id === id)) throw new Error('این محصول در سبد خرید نیست.')
  cartStore.write(lines.map(line => line.id === id ? { ...line, quantity } : line))
}

export function removeDemoCartLine(id) {
  cartStore.write(cartStore.read().filter(line => line && line.id !== id))
}

export function consumeDemoCartLines(purchasedLines) {
  const quantities = new Map(purchasedLines.map(line => [line.id, line.quantity]))
  cartStore.write(cartStore.read().filter(line => line && typeof line.id === 'string')
    .map(line => ({ ...line, quantity: line.quantity - (quantities.get(line.id) ?? 0) }))
    .filter(line => Number.isInteger(line.quantity) && line.quantity > 0))
}

export function changeDemoCartVariant(id, product, size, weight) {
  if (!product?.available || !Number.isFinite(weight) || weight<=0) throw new Error('این تنوع قابل انتخاب نیست.')
  const items = cartStore.read().filter(item=>item && typeof item.id==='string')
  const old = items.find(item=>item.id===id)
  if (!old || old.productId!==product.id) throw new Error('محصول در سبد خرید یافت نشد.')
  const nextId = cartLineId(product.id,size,weight)
  if (nextId===id) return
  const other = items.find(item=>item.id===nextId)
  const quantity = old.quantity + (other?.quantity ?? 0)
  if (quantity>DEMO_VARIANT_LIMIT) throw new Error('تعداد این تنوع از حداکثر آزمایشی بیشتر است.')
  cartStore.write([{ id:nextId,productId:product.id,size,weight,quantity },
    ...items.filter(item=>item.id!==id && item.id!==nextId)])
}
