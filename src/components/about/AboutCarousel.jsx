import { useState } from 'react'

import NavigationArrow from '../ui/NavigationArrow.jsx'

export default function AboutCarousel({ items, renderItem, visible = 4, showAll = false, label }) {
  const [offset, setOffset] = useState(0)
  const ordered = [...items.slice(offset), ...items.slice(0, offset)]
  const displayed = showAll ? ordered : ordered.slice(0, visible)
  const rotate = delta => setOffset(value => (value + delta + items.length) % items.length)

  return (
    <div className={`about-carousel ${showAll ? 'about-carousel-expanded' : ''}`} aria-label={label}>
      {!showAll && <NavigationArrow direction="right" appearance="filled" className="about-arrow" onClick={() => rotate(-1)} label="قبلی" />}
      <div className={`about-carousel-items ${visible === 2 ? 'about-carousel-two' : 'about-carousel-four'}`}>
        {displayed.map(renderItem)}
      </div>
      {!showAll && <NavigationArrow direction="left" appearance="filled" className="about-arrow" onClick={() => rotate(1)} label="بعدی" />}
    </div>
  )
}
