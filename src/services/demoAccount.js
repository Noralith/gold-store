import { validLocation } from '../data/locationOptions.js'
import createDemoStore from './createDemoStore.js'
import { getDemoSession, normalizeDigits, validDemoMobile } from './demoAuth.js'
import { orderStatus } from './demoOrders.js'

export const profileStore = createDemoStore('gold-store.demo.profile.v1', [])
export const addressStore = createDemoStore('gold-store.demo.addresses.v1', [])
export const notificationReadStore = createDemoStore('gold-store.demo.notification-read.v1', [])
export const blankProfile = { name:'خریدار نمونه', email:'', mobile:'' }
export const blankAddress = { label:'', name:'', mobile:'', province:'', city:'', address:'', postal:'' }
const clean = value => String(value ?? '').trim()
const requireSession = () => { if (!getDemoSession()) throw new Error('ابتدا وارد حساب آزمایشی شوید.') }

export function readProfile(snapshot) {
  const value = profileStore.read(snapshot)[0] ?? {}
  return { name:clean(value.name)||blankProfile.name, email:clean(value.email), mobile:clean(value.mobile) }
}
export function saveProfile(value) {
  requireSession()
  const profile = { name:clean(value.name), email:clean(value.email), mobile:normalizeDigits(clean(value.mobile)) }
  if (!profile.name || profile.name.length > 100) throw new Error('نام نمونه را وارد کنید.')
  if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) throw new Error('ایمیل نمونه معتبر نیست.')
  if (profile.mobile && !validDemoMobile(profile.mobile)) throw new Error('شماره موبایل نمونه معتبر نیست.')
  profileStore.write([profile])
  return profile
}
export function readAddresses(snapshot) {
  return addressStore.read(snapshot).filter(item=>item && typeof item.id==='string' && typeof item.address==='string')
}
export function addressToDraft(value) {
  return Object.fromEntries(['name','mobile','province','city','address','postal'].map(key=>[key,clean(value[key])]))
}
export function saveAddress(value, id = null) {
  requireSession()
  const existing = readAddresses()
  const record = { label:clean(value.label),...addressToDraft(value) }
  record.mobile=normalizeDigits(record.mobile)
  record.postal=normalizeDigits(record.postal)
  if (!validLocation(record.province,record.city)) throw new Error('استان و شهر معتبر را از فهرست انتخاب کنید.')
  if (Object.values(record).some(v=>!v) || !validDemoMobile(record.mobile) || !/^\d{10}$/.test(record.postal)) {
    throw new Error('تمام اطلاعات نشانی نمونه، شماره موبایل ۱۱ رقمی و کد پستی ۱۰ رقمی را کامل کنید.')
  }
  if (Object.values(record).some(v=>v.length>500)) throw new Error('اطلاعات واردشده بیش از حد طولانی است.')
  const old = existing.find(item=>item.id===id)
  const next = {...record,id:old?.id ?? (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),isDefault:old?.isDefault ?? existing.length===0}
  addressStore.write(old ? existing.map(item=>item.id===old.id?next:item) : [...existing,next])
  return next
}
export function setDefaultAddress(id) {
  requireSession()
  const items=readAddresses()
  if (items.some(item=>item.id===id)) addressStore.write(items.map(item=>({...item,isDefault:item.id===id})))
}
export function deleteAddress(id) {
  requireSession()
  const items=readAddresses().filter(item=>item.id!==id)
  addressStore.write(items.some(item=>item.isDefault)?items:items.map((item,index)=>({...item,isDefault:index===0})))
}
export function effectiveStatus(order, now=Date.now()) {
  return order.status==='pending-payment' && order.expiresAt<=now ? 'expired' : order.status
}
export function buildNotifications(orders, now=Date.now()) {
  return orders.flatMap(order=>{
    const status=effectiveStatus(order,now)
    const href='/account/orders/'+encodeURIComponent(order.id)
    const items=[{id:order.id+':created',title:'سفارش آزمایشی ثبت شد',description:'جزئیات سفارش '+order.id,date:order.createdAt,href}]
    if (status!=='pending-payment') items.push({id:order.id+':'+status,title:orderStatus[status]??'به‌روزرسانی سفارش',description:'سفارش '+order.id,date:status==='expired'?order.expiresAt:order.paidAt??order.createdAt,href})
    return items
  }).sort((a,b)=>b.date-a.date)
}
export function markNotificationsRead(ids) {
  requireSession()
  notificationReadStore.write([...new Set([...notificationReadStore.read(),...ids])])
}
