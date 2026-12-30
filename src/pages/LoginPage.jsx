import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import ActionButton from '../components/ui/ActionButton.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Chevron from '../components/ui/Chevron.jsx'
import { DEMO_OTP, normalizeDigits, safeReturnPath, startDemoSession, validDemoMobile } from '../services/demoAuth.js'
import useDemoAuth from '../hooks/useDemoAuth.js'
import '../styles/account.css'

export default function LoginPage() {
  const [params]=useSearchParams()
  const target=safeReturnPath(params.get('next'))
  const signedIn=useDemoAuth()
  const [mobile,setMobile]=useState('')
  const [otp,setOtp]=useState('')
  const [step,setStep]=useState(1)
  const [error,setError]=useState('')
  const [remaining,setRemaining]=useState(0)
  const [attempts,setAttempts]=useState(0)
  const [created,setCreated]=useState(false)
  useEffect(()=>{
    if(step!==2)return
    const timer=setInterval(()=>setRemaining(value=>Math.max(0,value-1)),1000)
    return ()=>clearInterval(timer)
  },[step])
  function requestCode(event){
    event.preventDefault()
    if(!validDemoMobile(mobile)){setError('شماره موبایل نمونه باید ۱۱ رقم و با ۰۹ شروع شود.');return}
    setError('');setStep(2);setRemaining(60);setAttempts(0)
  }
  function submitCode(event){
    event.preventDefault()
    if(attempts>=5){setError('برای تلاش دوباره، کد نمونه جدید درخواست کنید.');return}
    if(normalizeDigits(otp).trim()!==DEMO_OTP){setAttempts(n=>n+1);setError('کد آزمایشی صحیح نیست.');return}
    try {
      setCreated(window.localStorage.getItem('gold-store.demo.login-seen.v1')!=='yes')
      window.localStorage.setItem('gold-store.demo.login-seen.v1','yes')
    } catch { setCreated(false) }
    setError('');setStep(3);startDemoSession()
  }
  function back(){setStep(1);setError('');setOtp('')}
  const valid=validDemoMobile(mobile)
  if(signedIn&&step!==3)return <Navigate to={target} replace/>
  const home=target.startsWith('/checkout')?'/cart':'/'
  return <Container className="ac-login-page">
    <section className="ac-login-card" aria-labelledby="ac-login-title">
      {step===2?<button type="button" className="ac-login-corner ac-login-back" aria-label="ویرایش شماره موبایل" onClick={back}><Chevron direction="right"/></button>:<Link to={step===3?target:home} className="ac-login-corner" aria-label="بستن"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m9 9 6 6m0-6-6 6" strokeLinecap="round"/></svg></Link>}
      <img className="ac-login-logo" src={`${import.meta.env.BASE_URL}assets/images/figma-home/logo.svg`} alt="Jewelry"/>
      {step===1?<><h1 id="ac-login-title">ورود و ثبت نام</h1><p>برای ورود یا ثبت‌نام، شماره موبایل خود را وارد کنید.</p><form className="ac-form ac-login-form" onSubmit={requestCode}><label htmlFor="ac-mobile">شماره موبایل</label><input id="ac-mobile" type="tel" dir="ltr" inputMode="numeric" autoComplete="off" value={mobile} maxLength={11} onChange={event=>setMobile(normalizeDigits(event.target.value).replace(/\D/g,''))} required/><button type="button" className="ac-text" onClick={()=>setMobile('09120000000')}>استفاده از شماره نمونه</button>{error&&<p className="ac-error" role="alert">{error}</p>}<ActionButton type="submit" disabled={!valid}>ادامه</ActionButton></form><p className="ac-login-note">نسخه نمایشی ورود؛ هیچ پیامک واقعی ارسال نمی‌شود. از شماره ساختگی استفاده کنید.</p></>:step===2?<><h1 id="ac-login-title">کد تأیید را وارد کنید.</h1><p>کد تأیید نمونه برای شماره <b dir="ltr">{mobile}</b> آماده است.</p><form className="ac-form ac-login-form" onSubmit={submitCode}><label htmlFor="ac-otp">کد تأیید</label><input id="ac-otp" type="text" dir="ltr" inputMode="numeric" autoComplete="off" value={otp} maxLength={6} onChange={event=>setOtp(normalizeDigits(event.target.value).replace(/\D/g,''))} required/><p className="ac-login-hint">کد آزمایشی: <b dir="ltr">{DEMO_OTP}</b></p><button className="ac-text ac-resend" type="button" disabled={remaining>0} onClick={()=>{setRemaining(60);setAttempts(0);setError('');setOtp('')}}>{remaining>0?remaining.toLocaleString('fa-IR')+' ثانیه تا دریافت مجدد کد':'دریافت مجدد کد'}</button>{error&&<p className="ac-error" role="alert">{error}</p>}<ActionButton type="submit" disabled={otp.length!==6||attempts>=5}>تأیید</ActionButton></form></>:<><h1 id="ac-login-title">به ریماس گالری خوش آمدید.</h1><p>{created?'حساب آزمایشی شما با موفقیت ساخته شد.':'شما با موفقیت وارد حساب آزمایشی خود شدید.'}</p><ActionLink className="ac-login-continue" to={target} replace>{target==='/account'?'ورود به حساب کاربری':'ادامه'}</ActionLink><Link className="ac-text" to="/">ورود به صفحه اصلی</Link></>}
    </section>
  </Container>
}
