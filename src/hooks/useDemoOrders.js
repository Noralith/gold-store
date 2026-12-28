import { useSyncExternalStore } from 'react'
import { getDemoOrder, orderStore } from '../services/demoOrders.js'

export function useDemoOrder(id) {
  const snapshot = useSyncExternalStore(orderStore.subscribe,orderStore.snapshot,orderStore.emptySnapshot)
  return getDemoOrder(id,snapshot)
}

export function useDemoOrders() {
  const snapshot = useSyncExternalStore(orderStore.subscribe,orderStore.snapshot,orderStore.emptySnapshot)
  return orderStore.read(snapshot).filter(item=>item && typeof item.id==='string' && Array.isArray(item.lines)).sort((a,b)=>b.createdAt-a.createdAt)
}
