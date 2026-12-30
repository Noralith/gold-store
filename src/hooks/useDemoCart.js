import useStoreSnapshot from './useStoreSnapshot.js'
import { cartStore } from '../services/demoCart.js'
import { resolveCart } from '../data/cartPricing.js'

export default function useDemoCart() {
  const snapshot = useStoreSnapshot(cartStore)
  return resolveCart(snapshot)
}
