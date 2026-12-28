import { useId, useRef, useState } from 'react'
import { aboutValues } from '../../data/about.js'

export default function AboutValues() {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabsRef = useRef([])
  const selected = aboutValues[active]

  function onTabKeyDown(event, index) {
    let next
    if (event.key === 'ArrowLeft') next = (index + 1) % aboutValues.length
    else if (event.key === 'ArrowRight') next = (index - 1 + aboutValues.length) % aboutValues.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = aboutValues.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <section className="about-values" aria-label="ارزش‌های فروشگاه">
      <div role="tablist" aria-label="ارزش‌های فروشگاه" className="about-value-tabs">
        {aboutValues.map((item, index) => (
          <button
            key={item.id}
            ref={element => { tabsRef.current[index] = element }}
            id={`${baseId}-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={active === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => onTabKeyDown(event, index)}
            className={`about-value-tab ${active === index ? 'about-value-active' : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${selected.id}`} tabIndex={0} className="about-value-panel">
        <p>{selected.text}</p>
        <ul className="about-points">
          {selected.points.map(point => (
            <li key={point}>
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="m7 12 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
