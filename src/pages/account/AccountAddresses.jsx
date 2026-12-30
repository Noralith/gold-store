import { useState } from 'react'
import ProvinceCityFields from '../../components/address/ProvinceCityFields.jsx'
import ActionButton from '../../components/ui/ActionButton.jsx'
import { AccountHeading,AccountEmpty,AccountIcon } from '../../components/account/AccountUI.jsx'
import { useDemoAddresses } from '../../hooks/useDemoAccount.js'
import { blankAddress,saveAddress,deleteAddress,setDefaultAddress } from '../../services/demoAccount.js'
import { normalizeDigits } from '../../services/demoAuth.js'

const sample={label:'منزل نمونه',name:'خریدار نمونه',mobile:'09120000000',province:'فارس',city:'شیراز',address:'خیابان نمونه، پلاک ۱',postal:'0000000000'}
function AddressForm({initial,onCancel,onSave}){
  const [draft,setDraft]=useState(initial??blankAddress)
  const [error,setError]=useState('')
  function field(key,value){setDraft(old=>({...old,[key]:value}))}
  function submit(event){
    event.preventDefault()
    try {saveAddress(draft,initial?.id);onSave()}
    catch(err){setError(err.message)}
  }
  return <section className="ac-panel ac-detail"><div className="ac-section-heading"><h2>{initial?'ویرایش آدرس':'افزودن آدرس'}</h2><button className="ac-text" type="button" onClick={()=>setDraft(sample)}>پر کردن اطلاعات نمونه</button></div><form className="ac-form" onSubmit={submit}><div className="ac-fields">
    { [['label','عنوان آدرس'],['name','نام گیرنده']].map(([key,title])=><label key={key}>{title}<input required maxLength={100} value={draft[key]} onChange={event=>field(key,event.target.value)}/></label>) }
    <ProvinceCityFields draft={draft} setDraft={setDraft}/>
    <label>شماره تماس نمونه<input required dir="ltr" type="tel" inputMode="numeric" autoComplete="off" maxLength={11} value={draft.mobile} onChange={event=>field('mobile',normalizeDigits(event.target.value).replace(/\D/g,''))}/></label>
    <label>کدپستی نمونه<input required dir="ltr" inputMode="numeric" autoComplete="off" maxLength={10} value={draft.postal} onChange={event=>field('postal',normalizeDigits(event.target.value).replace(/\D/g,''))}/></label>
    <label className="ac-span">نشانی کامل<textarea required rows={3} maxLength={500} value={draft.address} onChange={event=>field('address',event.target.value)}/></label>
  </div><p className="ac-muted">آدرس‌های ساختگی ذخیره‌شده را می‌توانید هنگام تسویه حساب انتخاب کنید.</p>{error&&<p role="alert" className="ac-error">{error}</p>}<div className="ac-actions"><ActionButton type="submit">ذخیره آدرس</ActionButton><button className="ac-outline" type="button" onClick={onCancel}>انصراف</button></div></form></section>
}
export default function AccountAddresses(){
  const addresses=useDemoAddresses()
  const [editing,setEditing]=useState(null)
  const [message,setMessage]=useState('')
  const [removing,setRemoving]=useState(null)
  function remove(id){deleteAddress(id);setRemoving(null);if(editing===id)setEditing(null);setMessage('آدرس حذف شد.')}
  return <><AccountHeading title="آدرس‌های من"><ActionButton onClick={()=>{setEditing('new');setMessage('')}}>افزودن آدرس</ActionButton></AccountHeading>
    {editing&&<AddressForm key={editing} initial={addresses.find(item=>item.id===editing)} onCancel={()=>setEditing(null)} onSave={()=>{setEditing(null);setMessage('آدرس ذخیره شد.')}}/>}
    {message&&<p role="status" className="ac-success">{message}</p>}
    {!addresses.length&&!editing&&<AccountEmpty icon="addresses" title="هنوز آدرسی ثبت نشده است" description="با دکمه افزودن آدرس، نشانی نمونه‌ای برای استفاده در تسویه حساب اضافه کنید."/>}
    <div className="ac-address-grid">{addresses.map(item=><article className="ac-panel ac-address" key={item.id}><div className="ac-section-heading"><h2><AccountIcon name="addresses"/>{item.label}</h2>{item.isDefault&&<span className="ac-order-status">آدرس پیش‌فرض</span>}</div><p>{item.province}، {item.city}، {item.address}</p><dl className="ac-address-meta"><div><dt>گیرنده</dt><dd>{item.name}</dd></div><div><dt>شماره تماس</dt><dd dir="ltr">{item.mobile}</dd></div><div><dt>کد پستی</dt><dd dir="ltr">{item.postal}</dd></div></dl><div className="ac-actions"><button type="button" className="ac-outline" onClick={()=>{setEditing(item.id);setMessage('')}}>ویرایش</button><button type="button" className="ac-outline" onClick={()=>setRemoving(item.id)}>حذف</button>{!item.isDefault&&<button className="ac-text" type="button" onClick={()=>{setDefaultAddress(item.id);setMessage('آدرس پیش‌فرض تغییر کرد.')}}>انتخاب به‌عنوان پیش‌فرض</button>}</div>{removing===item.id&&<div className="ac-confirm"><p>این آدرس حذف شود؟</p><ActionButton size="compact" onClick={()=>remove(item.id)}>حذف آدرس</ActionButton><button type="button" className="ac-text" onClick={()=>setRemoving(null)}>انصراف</button></div>}</article>)}</div>
  </>
}
