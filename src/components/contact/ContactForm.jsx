import { useState } from 'react'
import SectionHeading from '../home/SectionHeading.jsx'
import ActionButton from '../ui/ActionButton.jsx'
import { normalizeDigits } from '../../services/demoAuth.js'
import { blankContact, submitDemoContact, validateContactForm } from '../../services/demoContact.js'

const fields = [
  { id:'firstName', label:'نام', required:true, maxLength:60 },
  { id:'lastName', label:'نام خانوادگی', required:true, maxLength:80 },
  { id:'mobile', label:'شماره موبایل', required:true, maxLength:11, type:'tel', inputMode:'numeric', dir:'ltr' },
  { id:'email', label:'ایمیل (اختیاری)', required:false, maxLength:150, type:'email', dir:'ltr' },
]

export default function ContactForm() {
  const [draft,setDraft] = useState(blankContact)
  const [errors,setErrors] = useState({})
  const [loading,setLoading] = useState(false)
  const [sent,setSent] = useState(false)
  const [submitError,setSubmitError] = useState('')
  function update(key,value) {
    const next = {
      ...draft,
      [key]: key==='mobile' ? normalizeDigits(value).replace(/\D/g,'').slice(0,11) : value,
    }
    setDraft(next)
    // Keep an existing field warning until the value is actually corrected.
    if (errors[key]) {
      const updatedErrors = {...errors}
      const issue = validateContactForm(next).errors[key]
      if (issue) updatedErrors[key] = issue
      else delete updatedErrors[key]
      setErrors(updatedErrors)
    }
    setSent(false)
    setSubmitError('')
  }
  function blur(key) {
    const issue = validateContactForm(draft).errors[key]
    setErrors(old=>{
      const next = {...old}
      if (issue) next[key] = issue
      else delete next[key]
      return next
    })
  }
  async function submit(event) {
    event.preventDefault()
    if (loading) return
    const form = event.currentTarget
    const validation = validateContactForm(draft)
    setErrors(validation.errors)
    setSent(false)
    setSubmitError('')
    if (!validation.valid) {
      // The form is not disabled just because it is incomplete.
      // Move users to the first field requiring correction.
      const firstInvalid = Object.keys(validation.errors)[0]
      form.elements.namedItem(firstInvalid)?.focus()
      return
    }
    setLoading(true)
    try {
      const result = await submitDemoContact(validation.values)
      if (result.ok) {
        setDraft(blankContact)
        setErrors({})
        setSent(true)
      } else {
        setErrors(result.errors)
      }
    } catch {
      setSubmitError('ارسال آزمایشی ناموفق بود. دوباره تلاش کنید.')
    } finally { setLoading(false) }
  }
  return (
    <section className="contact-message" aria-label="ارسال پیام">
      <SectionHeading title="ارسال پیام" href={null}/>
      <p className="contact-intro">شما می‌توانید از طریق کادر زیر، پیشنهادات، انتقادات و سؤالات خود را با ما در میان بگذارید. بخش‌های * ضروری هستند.</p>
      <form className="contact-form" onSubmit={submit} noValidate>
        <fieldset disabled={loading} className="contact-fieldset">
          <div className="contact-fields">
            {fields.map(field => (
              <div className="contact-field" key={field.id}>
                <label htmlFor={'contact-'+field.id}>{field.label}{field.required&&<span aria-hidden="true">: *</span>}</label>
                <input
                  id={'contact-'+field.id}
                  name={field.id}
                  type={field.type??'text'}
                  inputMode={field.inputMode}
                  dir={field.dir}
                  autoComplete="off"
                  required={field.required}
                  maxLength={field.maxLength}
                  value={draft[field.id]}
                  onChange={event=>update(field.id,event.target.value)}
                  onBlur={()=>blur(field.id)}
                  aria-invalid={Boolean(errors[field.id])}
                  aria-describedby={errors[field.id]?'contact-'+field.id+'-error':undefined}
                />
                {errors[field.id]&&<p id={'contact-'+field.id+'-error'} className="contact-error" role="alert">{errors[field.id]}</p>}
              </div>
            ))}
          </div>
          <div className="contact-field contact-message-field">
            <label htmlFor="contact-message">متن پیام: <span aria-hidden="true">*</span></label>
            <textarea id="contact-message" name="message" rows={7} maxLength={2000}
              value={draft.message} required onChange={event=>update('message',event.target.value)} onBlur={()=>blur('message')}
              aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?'contact-message-error':undefined}/>
            {errors.message&&<p className="contact-error" id="contact-message-error" role="alert">{errors.message}</p>}
          </div>
          <div className="contact-submit">
            <ActionButton type="submit" className={loading?'contact-button-loading':''} disabled={loading} aria-busy={loading}>
              {loading?<><span className="contact-spinner" aria-hidden="true"/>در حال ارسال...</>:'ارسال دیدگاه'}
            </ActionButton>
            <p className="contact-demo-note">نسخه نمایشی؛ از اطلاعات ساختگی استفاده کنید. پیام واقعی ارسال نمی‌شود.</p>
          </div>
        </fieldset>
        <div className="contact-feedback" aria-live="polite" aria-atomic="true">
          {loading&&<p className="contact-pending">در حال بررسی و ارسال آزمایشی پیام...</p>}
          {sent&&(
            <div className="contact-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
              <div><strong>پیام آزمایشی با موفقیت ثبت شد.</strong><p>هیچ پیام واقعی به سرور ارسال یا ذخیره نشده است.</p></div>
            </div>
          )}
          {submitError&&<p className="contact-error contact-form-warning" role="alert">{submitError}</p>}
          {!loading&&!sent&&!submitError&&Object.keys(errors).length>0&&<p className="contact-error contact-form-warning" role="alert">لطفاً فیلدهای مشخص‌شده را اصلاح کنید.</p>}
        </div>
      </form>
    </section>
  )
}
