import { normalizeDigits, validDemoMobile } from './demoAuth.js'

export const blankContact = { firstName: '', lastName: '', mobile: '', email: '', message: '' }

export function validateContactForm(draft) {
  const values = {
    firstName: String(draft.firstName ?? '').trim(),
    lastName: String(draft.lastName ?? '').trim(),
    mobile: normalizeDigits(String(draft.mobile ?? '').trim()),
    email: String(draft.email ?? '').trim(),
    message: String(draft.message ?? '').trim(),
  }
  const errors = {}
  if (!values.firstName) errors.firstName = 'وارد کردن نام الزامی است.'
  else if (values.firstName.length > 60) errors.firstName = 'نام نباید بیشتر از ۶۰ حرف باشد.'
  if (!values.lastName) errors.lastName = 'وارد کردن نام خانوادگی الزامی است.'
  else if (values.lastName.length > 80) errors.lastName = 'نام خانوادگی نباید بیشتر از ۸۰ حرف باشد.'
  if (!values.mobile) errors.mobile = 'وارد کردن شماره موبایل الزامی است.'
  else if (!validDemoMobile(values.mobile)) errors.mobile = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.'
  if (values.email && (values.email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))) errors.email = 'ایمیل نمونه معتبر نیست.'
  if (!values.message) errors.message = 'وارد کردن متن پیام الزامی است.'
  else if (values.message.length > 2000) errors.message = 'متن پیام نباید بیشتر از ۲۰۰۰ حرف باشد.'
  return { values, errors, valid: Object.keys(errors).length===0 }
}

// The preview deliberately does not transmit or persist contact details.
export async function submitDemoContact(draft) {
  const result = validateContactForm(draft)
  if (!result.valid) return { ok:false, errors:result.errors }
  await new Promise(resolve => setTimeout(resolve, 1200))
  return { ok:true }
}
