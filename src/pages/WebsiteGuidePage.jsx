import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import GuideVideo from '../components/guide/GuideVideo.jsx'
import GuideTopics from '../components/guide/GuideTopics.jsx'
import { getGuideSection } from '../data/websiteGuide.js'
import { getMotionScrollBehavior } from '../utils/motion.js'
import '../styles/website-guide.css'

export default function WebsiteGuidePage() {
  const [params, setParams] = useSearchParams()
  const section = getGuideSection(params.get('section'))
  const topicsRef = useRef(null)

  function selectSection(id) {
    if (section.id === id) return
    const next = new URLSearchParams(params)
    if (id === 'login') next.delete('section')
    else next.set('section', id)
    setParams(next)
  }

  function viewSteps() {
    topicsRef.current?.focus({ preventScroll: true })
    topicsRef.current?.scrollIntoView({ behavior: getMotionScrollBehavior(), block: 'start' })
  }

  return (
    <Container className="website-guide">
      <h1 className="sr-only">راهنمای استفاده از سایت</h1>
      <p className="website-guide-intro">
        در این بخش، تمام آنچه برای استفاده آسان‌تر از فروشگاه نیاز دارید گردآوری کرده‌ایم؛ از راهنمای ثبت‌نام و خرید گرفته تا پیگیری سفارش، مدیریت حساب کاربری و هر آنچه به شما کمک می‌کند تجربه‌ای بهتر و آسان‌تر داشته باشید.
      </p>
      <GuideVideo onViewSteps={viewSteps}/>
      <section className="website-guide-topics" ref={topicsRef} tabIndex={-1} aria-label="راهنمای تصویری">
        <p className="website-guide-info website-guide-topics-intro">
          در این بخش آموزش تصویری بخش‌های مختلف قرار دارد. می‌توانید با انتخاب بخش مورد نظر، آموزش آن بخش را به صورت مرحله‌به‌مرحله دنبال کنید.
        </p>
        <GuideTopics section={section} onSelect={selectSection}/>
      </section>
    </Container>
  )
}
