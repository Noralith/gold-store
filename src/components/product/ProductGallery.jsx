import { useState } from 'react'
import NavigationArrow from '../ui/NavigationArrow.jsx'

export default function ProductGallery({ title, images }) {
  const [active, setActive] = useState(0)
  return (
    <section className="pd-gallery" aria-label="تصاویر محصول">
      {images.length > 1 && <div className="pd-thumbnails">
        {images.map((src,i) => <button key={src} type="button" className="pd-thumb" aria-label={`نمایش تصویر ${i+1}`} aria-pressed={i===active} onClick={() => setActive(i)}>
          <img src={src} alt="" />
        </button>)}
        <div className="pd-gallery-nav">
          <NavigationArrow direction="right" label="تصویر قبلی" appearance="filled" disabled={active===0} onClick={() => setActive(i => i-1)}/>
          <NavigationArrow direction="left" label="تصویر بعدی" appearance="filled" disabled={active===images.length-1} onClick={() => setActive(i => i+1)}/>
        </div>
      </div>}
      <div className="pd-main-image">
        {images.length ? <img src={images[active]} alt={`${title}، تصویر ${active+1}`} /> :
          <p>تصویر محصول هنوز ثبت نشده است.</p>}
      </div>
    </section>
  )
}
