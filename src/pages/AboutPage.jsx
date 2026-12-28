import { useState } from 'react'
import ActionButton from '../components/ui/ActionButton.jsx'
import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import SectionHeading from '../components/home/SectionHeading.jsx'
import Benefits from '../components/home/Benefits.jsx'
import AboutValues from '../components/about/AboutValues.jsx'
import AboutCarousel from '../components/about/AboutCarousel.jsx'
import UserAvatar from '../components/ui/UserAvatar.jsx'
import { aboutCredentials, aboutImages, aboutReviews, aboutStats, aboutTeam } from '../data/about.js'
import '../styles/about.css'

function AboutIntro() {
  return (
    <section className="about-intro" aria-label="معرفی گالری">
      <div className="about-intro-images">
        <img src={aboutImages.introBack} alt="گردنبند طلا در دست" className="about-intro-back" width="249" height="375" />
        <img src={aboutImages.introFront} alt="جزئیات زیورآلات طلا" className="about-intro-front" width="246" height="372" />
      </div>
      <div className="about-intro-copy">
        <SectionHeading title="آشنایی بیشتر با گالری جولری" href={null} />
        <h3 className="about-subheading">زیبایی، اصالت و اعتماد در کنار هم</h3>
        <p className="about-paragraph">ما باور داریم طلا تنها یک زیور زیبا نیست؛ بلکه ارزشی ماندگار و خاطره‌ای همیشگی است. تلاش ما این است که با ارائه محصولاتی باکیفیت، طرح‌های چشم‌نواز و تضمین اصالت کالا، تجربه‌ای متفاوت و مطمئن از خرید طلا برای شما رقم بزنیم. در کنار شما هستیم تا انتخابی زیبا، آگاهانه و ارزشمند داشته باشید.</p>
        <div className="about-stats">
          {aboutStats.map(item => (
            <div key={item.label} className="about-stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <p className="about-demo-note">آمار نمونه از طرح فیگما؛ نیازمند تأیید فروشگاه.</p>
      </div>
    </section>
  )
}

function AboutStory() {
  return (
    <section className="about-story">
      <div>
        <SectionHeading title="داستان ما" href={null} />
        <p className="about-paragraph">گالری جولری با هدف ایجاد تجربه‌ای متفاوت از خرید طلا و جواهر شکل گرفت. ما با یک باور ساده شروع کردیم: خرید طلا باید تجربه‌ای امن، شفاف و لذت‌بخش باشد. به همین دلیل تلاش می‌کنیم با ارائه محصولات اصیل، قیمت‌گذاری شفاف و همراهی همیشگی، اعتماد شما را به ارزشمندترین دارایی خود تبدیل کنیم.</p>
      </div>
      <img src={aboutImages.story} alt="دستبند و انگشتر طلا" width="226" height="272" loading="lazy" className="about-story-image" />
    </section>
  )
}

function AboutCredentials() {
  return (
    <section className="about-credentials">
      <SectionHeading title="اعتبار و استانداردهای لازم" href={null} />
      <p className="about-paragraph">فعالیت فروشگاه در چارچوب الزامات و استانداردهای لازم در حوزه تولید طلا و فروش آنلاین تعریف می‌شود. اطلاعات مجوزها و اعتبار آن‌ها پس از تأیید مالک فروشگاه تکمیل خواهد شد.</p>
      <p className="about-demo-note">تصاویر مجوزها و نمادهای زیر نمونهٔ طرح هستند و تأیید اعتبار فروشگاه محسوب نمی‌شوند.</p>
      <div className="about-credential-grid">
        <img src={aboutImages.credential} alt="تصویر نمونه پروانه کسب در طراحی" width="529" height="384" loading="lazy" className="about-credential-document" />
        <div className="about-credential-cards">
          {aboutCredentials.map(item => (
            <article key={item.label} className="about-credential-card">
              <img src={item.image} alt="" loading="lazy" />
              <h3>{item.label}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutTeam() {
  return (
    <section className="about-team">
      <SectionHeading title="تیم ما" href={null} />
      <p className="about-demo-note">تصاویر و نقش‌ها نمونه هستند؛ نام اعضای واقعی پس از تأیید ثبت می‌شود.</p>
      <AboutCarousel items={aboutTeam} label="اعضای تیم" renderItem={member => (
        <article className="about-team-card" key={member.id}>
          <img src={member.image} alt="" width="208" height="208" loading="lazy" />
          <h3 className="about-team-name"><span aria-hidden="true"/>{member.name}<span aria-hidden="true"/></h3>
          <p>{member.role}</p>
        </article>
      )} />
    </section>
  )
}

function AboutReviews() {
  const [showAll, setShowAll] = useState(false)
  return (
    <section className="about-reviews">
      <div className="about-review-heading">
        <SectionHeading title="نظرات مشتریان" href={null} />
        <ActionButton size="compact" aria-expanded={showAll} onClick={() => setShowAll(value => !value)}>{showAll ? 'کمتر' : 'بیشتر'}</ActionButton>
      </div>
      <p className="about-demo-note">نظرات نمونه جهت پیش‌نمایش رابط کاربری.</p>
      <AboutCarousel items={aboutReviews} visible={2} showAll={showAll} label="نظرات نمونه مشتریان" renderItem={review => (
        <article key={review.id} className="about-review-card">
          <UserAvatar authorId={review.authorId} photoUrl={review.photoUrl} name={review.name} className="review-avatar" />
          <div>
            <h3>{review.name}</h3>
            <p>{review.text}</p>
          </div>
        </article>
      )} />
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <PageBanner title="درباره ما" background={aboutImages.banner} illustration={aboutImages.bannerJewelry} illustrationAlt="ترکیب زیورآلات طلا" />
      <Container className="about-main">
        <AboutIntro />
        <section className="about-why-heading" aria-labelledby="about-why-title">
          <span aria-hidden="true" />
          <h2 id="about-why-title">چرا گالری طلای ما</h2>
          <span aria-hidden="true" />
        </section>
      </Container>
      <Benefits />
      <Container className="about-main about-following">
        <AboutStory />
        <AboutCredentials />
        <AboutValues />
        <AboutTeam />
        <AboutReviews />
      </Container>
    </div>
  )
}
