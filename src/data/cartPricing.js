import { findProduct, productDetail, demoVariantPrice } from './productDetail.js'
import { cartLineId, cartStore, DEMO_VARIANT_LIMIT } from '../services/demoCart.js'

const faMoney = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 })
export const money = n => faMoney.format(n)
export const number = n => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(n)

export function resolveCart(snapshot) {
  const rows = cartStore.read(snapshot).filter(line => line && typeof line.id === 'string').map(line => {
    const product = findProduct(line.productId)
    const detail = product ? productDetail(product) : null
    const validSize = detail && (detail.sizes.length ? detail.sizes.includes(line.size) : !line.size)
    const valid = !!(detail && validSize && detail.weights.includes(line.weight) &&
      Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= DEMO_VARIANT_LIMIT &&
      line.id === cartLineId(line.productId, line.size, line.weight))
    const available = !!(valid && product.available)
    const unitPrice = valid ? demoVariantPrice(product, line.weight) : 0
    const initialPrice = valid && product.oldPrice > product.price
      ? Math.round(product.oldPrice * line.weight / product.weight) : unitPrice
    return {
      ...line, product, image: detail?.gallery[0] ?? product?.src ?? null,
      valid, available, unitPrice, initialPrice,
      total: available ? unitPrice * line.quantity : 0,
      discount: available ? Math.max(0, initialPrice - unitPrice) * line.quantity : 0,
    }
  })
  const total = rows.reduce((sum,row) => sum + row.total,0)
  const discount = rows.reduce((sum,row) => sum + row.discount,0)
  return {
    rows, total, discount, subtotal: total + discount,
    quantity: rows.reduce((sum,row) => sum + (Number.isInteger(row.quantity) && row.quantity>0 ? row.quantity : 0),0),
    canCheckout: rows.length>0 && rows.every(row=>row.available),
  }
}

export function cartSignature(cart) {
  return JSON.stringify(cart.rows.map(row=>[row.id,row.quantity,row.unitPrice,row.available]).sort((a,b)=>a[0].localeCompare(b[0])))
}
