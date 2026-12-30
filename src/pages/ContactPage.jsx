import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import ContactInfo from '../components/contact/ContactInfo.jsx'
import ContactForm from '../components/contact/ContactForm.jsx'
import { contactImages } from '../data/contact.js'
import '../styles/contact.css'

export default function ContactPage() {
  return (
    <div className="contact-page">
      <PageBanner title="تماس با ما" background={contactImages.banner} illustration={contactImages.jewelry} illustrationAlt="گردنبند طلا روی بافت چوب" />
      <Container className="contact-main">
        <ContactInfo/>
        <ContactForm/>
      </Container>
    </div>
  )
}
