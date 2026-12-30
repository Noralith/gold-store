import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import { contactDetails } from '../../data/contact.js'
import { isExternalContact } from '../../services/contactLinks.js'
import '../../styles/footer.css'

const links = [
  ['صفحه اصلی', '/'], ['وبلاگ', '/blog'],
  ['فروشگاه', '/shop'], ['راهنمای خرید', '/website-guide'],
  ['تماس با ما', '/contact'], ['راهنمای تعیین سایز', '/size-guide'],
  ['درباره ما', '/about'], ['سوالات متداول', '/faq'],
  ['قوانین و مقررات', '/terms'], ['حساب کاربری', '/account'],
]
const contactOrder = ['youtube','phone','whatsapp','email','bale','instagram','telegram','location']

function FooterContact({ item }) {
  const contents = <>
    <span className="gold-footer-contact-label">
      <span className="gold-footer-contact-icon" aria-hidden="true" style={{ maskImage: 'url(' + item.icon + ')' }}/>
      {item.label}:
    </span>
    <span dir={item.dir} className="gold-footer-contact-value">{item.value}</span>
  </>
  if (!item.href) return <div className="gold-footer-contact">{contents}</div>
  const external = isExternalContact(item.href)
  return <a className="gold-footer-contact" href={item.href} target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined} title={item.label + ' (اطلاعات نمونه)'}>{contents}</a>
}

export default function Footer() {
  const contacts = contactOrder.map(id => contactDetails.find(item => item.id === id)).filter(Boolean)
  return (
    <footer className="gold-footer">
      <Container>
        <div className="gold-footer-grid">
          <div className="gold-footer-section">
            <Link to="/" className="gold-footer-logo"><img src={`${import.meta.env.BASE_URL}assets/images/figma-home/logo.svg`} alt="Jewelry" width="134" height="45"/></Link>
            <nav aria-label="پیوندهای فوتر">
              <ul className="gold-footer-links">
                {links.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}
              </ul>
            </nav>
          </div>
          <div className="gold-footer-section">
            <ul className="gold-footer-contacts" aria-label="راه‌های ارتباطی فروشگاه">
              {contacts.map(item => <li key={item.id}><FooterContact item={item}/></li>)}
            </ul>
            <p className="gold-footer-note">اطلاعات تماس نمونه است.</p>
          </div>
          <div className="gold-footer-section gold-footer-licenses">
            <figure className="gold-footer-license-preview">
              <figcaption>نمونهٔ طراحی — مجوزها تأیید نشده‌اند</figcaption>
              <img src={`${import.meta.env.BASE_URL}assets/images/figma-footer/license-layout-sample.png`} alt="تصویر نمونه چیدمان پروانه کسب و نشان‌ها در طرح فیگما؛ این تصویر تأیید اعتبار فروشگاه نیست" width="584" height="824" loading="lazy"/>
            </figure>
          </div>
        </div>
      </Container>
    </footer>
  )
}
