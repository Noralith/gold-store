import useStoreSnapshot from './useStoreSnapshot.js'
import { getDemoOrder, orderStore } from '../services/demoOrders.js'

export function useDemoOrder(id) {
  const snapshot = useStoreSnapshot(orderStore)
  return getDemoOrder(id,snapshot)
}

export function useDemoOrders() {
  const snapshot = useStoreSnapshot(orderStore)
  return orderStore.read(snapshot).filter(item=>item && typeof item.id==='string' && Array.isArray(item.lines)).sort((a,b)=>b.createdAt-a.createdAt)
}
