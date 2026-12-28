import { useSyncExternalStore } from 'react'
import { cartStore } from '../services/demoCart.js'
import { resolveCart } from '../data/cartPricing.js'

export default function useDemoCart() {
  const snapshot = useSyncExternalStore(cartStore.subscribe,cartStore.snapshot,cartStore.emptySnapshot)
  return resolveCart(snapshot)
}
