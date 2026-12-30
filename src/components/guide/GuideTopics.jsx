import { useEffect, useRef } from 'react'
import ActionLink from '../ui/ActionLink.jsx'
import { guideSections } from '../../data/websiteGuide.js'

export default function GuideTopics({ section, onSelect }) {
  const panelRef = useRef(null)
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [section.id])

  return (
    <div className="website-guide-layout">
      <div className="website-guide-menu" role="group" aria-label="موضوعات راهنما">
        {guideSections.map(topic => (
          <button type="button" key={topic.id} aria-pressed={section.id === topic.id}
            aria-controls="website-guide-panel" onClick={() => onSelect(topic.id)}>
            {topic.title}
          </button>
        ))}
      </div>
      <section id="website-guide-panel" className="website-guide-panel" ref={panelRef}
        aria-labelledby="website-guide-topic-title" tabIndex={0}>
        <div className="website-guide-panel-content" dir="rtl">
          <h2 id="website-guide-topic-title">{section.heading}</h2>
          <ol className="website-guide-steps">
            {section.steps.map((step, index) => (
              <li key={index} className="website-guide-step">
                <p><span>{(index + 1).toLocaleString('fa-IR')}. </span>{step.text}</p>
                {step.image && <img src={step.image} alt={step.alt} className="website-guide-step-image" loading="lazy"/>}
                {step.action && <ActionLink to={step.action.to} size="compact">{step.action.label}</ActionLink>}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
