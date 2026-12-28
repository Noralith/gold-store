export const deliveryOptions = [
  { id: 'post', title: 'ارسال با پست یا شرکت حمل‌ونقل', description: 'هزینه ارسال هنگام تحویل با مشتری است.' },
  { id: 'secure', title: 'ارسال اختصاصی و امن', description: 'هماهنگی ارسال و هزینه هنگام تحویل انجام می‌شود.' },
  { id: 'pickup', title: 'دریافت حضوری از فروشگاه', description: 'تحویل پس از هماهنگی با فروشگاه.' },
]
export const paymentOptions = [
  { id: 'online', title: 'پرداخت آنلاین', description: 'درگاه پرداخت آزمایشی با مهلت پنج دقیقه.' },
  { id: 'transfer', title: 'کارت‌به‌کارت', description: 'ثبت درخواست پرداخت برای بررسی؛ بدون انتقال وجه واقعی.' },
  { id: 'in-person', title: 'پرداخت حضوری', description: 'در زمان دریافت حضوری از فروشگاه.' },
]
export const labelOf = (options,id) => options.find(item=>item.id===id)?.title ?? '—'
export const paymentAllowed = (method,delivery)=>paymentOptions.some(item=>item.id===method) &&
  deliveryOptions.some(item=>item.id===delivery) && (method!=='in-person' || delivery==='pickup')
