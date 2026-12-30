// A tab-local demo session only. No SMS, password, national ID, or phone is stored.
const KEY = 'gold-store.demo.session.v1'
const CHANGE = 'gold-store:demo-session'
let fallback = false
let memoryOnly = false

export function getDemoSession() {
  if (typeof window==='undefined') return false
  if (memoryOnly) return fallback
  try { return window.sessionStorage.getItem(KEY)==='active' }
  catch { return fallback }
}

export function startDemoSession() {
  fallback = true
  try { window.sessionStorage.setItem(KEY,'active') }
  catch { memoryOnly = true }
  window.dispatchEvent(new Event(CHANGE))
}
export function endDemoSession() {
  fallback = false
  try { window.sessionStorage.removeItem(KEY) }
  catch { memoryOnly = true }
  window.dispatchEvent(new Event(CHANGE))
}
export function subscribeDemoSession(listener) {
  window.addEventListener(CHANGE,listener)
  return ()=>window.removeEventListener(CHANGE,listener)
}
export const demoSessionServerSnapshot = ()=>false
export const DEMO_OTP = '123456'
export function normalizeDigits(value) {
  return String(value).replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
}
export function validDemoMobile(value) { return /^09\d{9}$/.test(normalizeDigits(value).trim()) }
export function safeReturnPath(value) {
  // Allow known internal routes only. Never accept protocol-relative/external URLs.
  const allowed = /^(?:\/|\/cart|\/checkout(?:\/(?:pay|result)\/GS-[A-Za-z0-9-]+)?|\/account(?:\/(?:profile|addresses|favorites|notifications|reviews|wallet|custom-orders|orders(?:\/GS-[A-Za-z0-9-]+)?))?|\/product\/[A-Za-z0-9_-]+(?:\/reviews)?)$/
  return typeof value === 'string' && allowed.test(value) ? value : '/account'
}
