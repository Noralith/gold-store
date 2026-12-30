import useStoreSnapshot from './useStoreSnapshot.js'
import { useEffect, useState } from 'react'
import { addressStore, profileStore, notificationReadStore, readAddresses, readProfile, buildNotifications } from '../services/demoAccount.js'
import { useDemoOrders } from './useDemoOrders.js'
import { useFavoriteIds } from './useFavorite.js'
import { reviewStore } from '../services/demoReviews.js'
import { DEMO_PROFILE_ID } from '../services/profilePhoto.js'
import { catalog } from '../data/shopCatalog.js'

export function useDemoProfile() { return readProfile(useStoreSnapshot(profileStore)) }
export function useDemoAddresses() { return readAddresses(useStoreSnapshot(addressStore)) }
export function useDemoFavorites() {
  const ids = useFavoriteIds()
  return catalog.filter(item=>ids.includes(item.id))
}
export function useMyReviews() {
  return reviewStore.read(useStoreSnapshot(reviewStore)).filter(item=>item?.authorId===DEMO_PROFILE_ID)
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
  const readIds=notificationReadStore.read(useStoreSnapshot(notificationReadStore))
  return buildNotifications(orders,now).map(item=>({...item,read:readIds.includes(item.id)}))
}
