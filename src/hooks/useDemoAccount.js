import { useEffect, useState, useSyncExternalStore } from 'react'
import { addressStore, profileStore, notificationReadStore, readAddresses, readProfile, buildNotifications } from '../services/demoAccount.js'
import { useDemoOrders } from './useDemoOrders.js'
import { getFavoriteSnapshot, parseFavorites, subscribeFavorites } from '../services/demoFavorites.js'
import { reviewStore } from '../services/demoReviews.js'
import { DEMO_PROFILE_ID } from '../services/profilePhoto.js'
import { catalog } from '../data/shopCatalog.js'

function useLocalSnapshot(store) {
  return useSyncExternalStore(store.subscribe,store.snapshot,store.emptySnapshot)
}
export function useDemoProfile() { return readProfile(useLocalSnapshot(profileStore)) }
export function useDemoAddresses() { return readAddresses(useLocalSnapshot(addressStore)) }
const emptyFavorites = ()=>'[]'
export function useDemoFavorites() {
  const ids = parseFavorites(useSyncExternalStore(subscribeFavorites,getFavoriteSnapshot,emptyFavorites))
  return catalog.filter(item=>ids.includes(item.id))
}
export function useMyReviews() {
  return reviewStore.read(useLocalSnapshot(reviewStore)).filter(item=>item?.authorId===DEMO_PROFILE_ID)
}
export function useAccountClock() {
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{
    const timer=setInterval(()=>setNow(Date.now()),1000)
    return ()=>clearInterval(timer)
  },[])
  return now
}
export function useDemoNotifications() {
  const orders=useDemoOrders()
  const now=useAccountClock()
  const readIds=notificationReadStore.read(useLocalSnapshot(notificationReadStore))
  return buildNotifications(orders,now).map(item=>({...item,read:readIds.includes(item.id)}))
}
