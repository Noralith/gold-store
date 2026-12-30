import { contactDetails, contactHours, contactImages } from '../../data/contact.js'
import { isExternalContact } from '../../services/contactLinks.js'

function ContactChannel({item}) {
  const content = <>
    <span className="contact-channel-label">
      <img src={item.icon} width="24" height="24" alt="" aria-hidden="true"/>
      <span>{item.label}:</span>
    </span>
    <span className="contact-channel-value" dir={item.dir}>{item.value}</span>
  </>
  if (!item.href) {
    return <div className="contact-channel contact-channel-unavailable">{content}</div>
  }
  const external = isExternalContact(item.href)
  return (
    <a className="contact-channel contact-channel-link" href={item.href}
       target={external?'_blank':undefined}
       rel={external?'noopener noreferrer':undefined}
       title={item.label+' (اطلاعات نمونه)'}>
      {content}
    </a>
  )
}

export default function ContactInfo() {
  const mapLink = contactDetails.find(item=>item.id==='location')?.href
  const mapImage = <img
    src={contactImages.map}
    alt="تصویر نمونه نقشه موقعیت فروشگاه در طرح فیگما؛ موقعیت واقعی تأیید نشده است"
    width="352"
    height="435"
  />
  return (
    <section className="contact-information" aria-label="راه‌های ارتباطی فروشگاه">
      <div className="contact-info-grid">
        <ul className="contact-info-card">
          {contactDetails.map(item => (
            <li className="contact-info-row" key={item.id}>
              <ContactChannel item={item}/>
            </li>
          ))}
        </ul>
        <figure className="contact-map">
          {mapLink?<a href={mapLink} className="contact-map-link" target="_blank" rel="noopener noreferrer" aria-label="مشاهده نشانی نمونه در نقشه">{mapImage}</a>:mapImage}
        </figure>
      </div>
      <p className="contact-hours">ساعت پاسخ‌دهی پشتیبانی آنلاین: {contactHours}</p>
      <p className="contact-demo-note">اطلاعات و لینک‌های تماس، ساعات کاری و نقشه نمونه هستند. پیش از تماس یا ارسال پیام، مقصد را بررسی کنید؛ اطلاعات واقعی پس از تأیید فروشگاه به‌روزرسانی می‌شود.</p>
    </section>
  )
}
