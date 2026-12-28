import { useState } from 'react'
import ProfilePhotoEditor from '../../components/account/ProfilePhotoEditor.jsx'
import ActionButton from '../../components/ui/ActionButton.jsx'
import { AccountHeading } from '../../components/account/AccountUI.jsx'
import { useDemoProfile } from '../../hooks/useDemoAccount.js'
import { saveProfile } from '../../services/demoAccount.js'
import { normalizeDigits } from '../../services/demoAuth.js'

export default function AccountProfile() {
  const profile=useDemoProfile()
  const [draft,setDraft]=useState(profile)
  const [message,setMessage]=useState('')
  const [error,setError]=useState('')
  function field(key,value){ setDraft(old=>({...old,[key]:value}));setMessage('');setError('') }
  function submit(event){
    event.preventDefault()
    try { setDraft(saveProfile(draft));setMessage('اطلاعات نمونه ذخیره شد.');setError('') }
    catch(err){setError(err.message);setMessage('')}
  }
  return <><AccountHeading title="اطلاعات حساب کاربری"/><section className="ac-panel ac-detail"><h2>اطلاعات شخصی</h2><form className="ac-form" onSubmit={submit}><div className="ac-fields"><label>نام و نام خانوادگی<input value={draft.name} required maxLength={100} onChange={event=>field('name',event.target.value)}/></label><label>شماره موبایل نمونه (اختیاری)<input type="tel" dir="ltr" inputMode="numeric" autoComplete="off" maxLength={11} value={draft.mobile} onChange={event=>field('mobile',normalizeDigits(event.target.value).replace(/\D/g,''))}/></label><label className="ac-span">ایمیل نمونه (اختیاری)<input type="email" dir="ltr" autoComplete="off" maxLength={150} value={draft.email} onChange={event=>field('email',event.target.value)}/></label></div><p className="ac-muted">فقط اطلاعات ساختگی وارد کنید؛ اطلاعات حساب در مرورگر ذخیره می‌شود.</p><div className="ac-actions"><ActionButton type="submit">ذخیره تغییرات</ActionButton><button className="ac-outline" type="button" onClick={()=>{setDraft(profile);setError('');setMessage('')}}>انصراف</button></div>{message&&<p role="status" className="ac-success">{message}</p>}{error&&<p role="alert" className="ac-error">{error}</p>}</form></section><ProfilePhotoEditor/><section className="ac-panel ac-detail"><h2>احراز هویت</h2><p className="ac-muted">احراز هویت واقعی و اتصال به سرویس تطبیق مالکیت کارت بانکی فعال نیست. ورود کد ملی برای ورود به حساب الزامی نیست.</p></section></>
}
