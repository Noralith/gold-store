import { useState } from 'react'
import Container from '../components/layout/Container.jsx'
import PageBanner from '../components/layout/PageBanner.jsx'
import FaqAccordion from '../components/faq/FaqAccordion.jsx'
import { faqCategories } from '../data/faq.js'

export default function FaqPage() {
  const [categoryId, setCategoryId] = useState(faqCategories[0].id)
  const [openId, setOpenId] = useState(null)
  const activeCategory = faqCategories.find(({ id }) => id === categoryId)

  function selectCategory(id) {
    if (id === categoryId) return
    setCategoryId(id)
    setOpenId(null)
  }

  return (
    <div className="faq-page">
      <PageBanner
        title="سؤالات متداول"
        background={`${import.meta.env.BASE_URL}assets/images/figma-contact/banner-background.svg`}
        illustration={`${import.meta.env.BASE_URL}assets/images/figma-faq/banner-jewelry.svg`}
      />
      <Container className="faq-main">
        <div className="faq-layout">
          <div className="faq-categories" role="group" aria-label="دسته‌بندی سؤالات متداول">
            {faqCategories.map(({ id, title }) => (
              <button
                key={id}
                type="button"
                className="faq-category"
                aria-pressed={categoryId === id}
                onClick={() => selectCategory(id)}
              >
                {title}
              </button>
            ))}
          </div>
          <FaqAccordion
            questions={activeCategory.questions}
            categoryTitle={activeCategory.title}
            openId={openId}
            onToggle={(id) => setOpenId((previous) => previous === id ? null : id)}
          />
        </div>
      </Container>
    </div>
  )
}
