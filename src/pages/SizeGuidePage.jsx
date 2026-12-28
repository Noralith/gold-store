import { Link, useLocation, useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container.jsx'
import { sizeGuides } from '../data/sizeGuide.js'
import { findProduct } from '../data/productDetail.js'
import '../styles/size-guide.css'

function SizeTable({ table }) {
  return (
    <section className="size-guide-table-section">
      {table.title && <h2>{table.title}</h2>}
      {table.image && <img className="size-guide-length-image" src={table.image} alt={table.title} loading="lazy" />}
      <div className="size-guide-table-wrap">
        <table>
          <thead><tr>{table.headers.map(title => <th scope="col" key={title}>{title}</th>)}</tr></thead>
          <tbody>{table.rows.map((row, i) => <tr key={i}>{row.map((cell,j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </section>
  )
}

export default function SizeGuidePage() {
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const guide = sizeGuides.find(item => item.id === params.get('type')) ?? sizeGuides[0]
  const product = findProduct(params.get('from'))
  const from = product ? `/product/${encodeURIComponent(product.id)}` : ''
  const returnSearch = typeof location.state?.returnSearch === 'string' && location.state.returnSearch.startsWith('?') ? location.state.returnSearch : ''
  function selectGuide(id) {
    const next = new URLSearchParams(params)
    next.set('type', id)
    setParams(next, { state: location.state })
  }

  return (
    <Container className="size-guide-page">
      {product && <Link className="size-guide-back" to={{ pathname: from, search: returnSearch }}>› بازگشت به {product.title}</Link>}
      <h1 className="sr-only">راهنمای تعیین سایز زیورآلات</h1>
      <nav className="size-guide-tabs" aria-label="نوع زیورآلات">
        {sizeGuides.map(item => (
          <button type="button" key={item.id} aria-pressed={guide.id === item.id} onClick={() => selectGuide(item.id)}>{item.title}</button>
        ))}
      </nav>
      <div className="size-guide-columns">
        <div className="size-guide-content">
          <p className="size-guide-intro">{guide.intro}</p>
          {guide.illustrations && (
            <div className="size-guide-illustrations">
              {guide.illustrations.map((src,i) => <img key={src} src={src} alt={`مرحله ${i+1} اندازه‌گیری ${guide.title}`} />)}
            </div>
          )}
          {guide.tables.map((table,i) => <SizeTable key={i} table={table} />)}
          <p className="size-guide-note">اعداد نمونهٔ طرح برای نمایش اولیه هستند و باید پیش از فروش واقعی با جدول اندازه‌های تأییدشده جایگزین یا بررسی شوند.</p>
        </div>
        <aside className="size-guide-photo"><img src={guide.photo} alt={guide.title}/></aside>
      </div>
      {product && <Link className="size-guide-back size-guide-back-bottom" to={{ pathname: from, search: returnSearch }}>بازگشت به انتخاب سایز محصول</Link>}
    </Container>
  )
}
