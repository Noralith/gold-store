import NavigationArrow from '../ui/NavigationArrow.jsx'

export default function BlogPagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return (
    <nav className="blog-pagination" aria-label="صفحه‌بندی مقالات">
      <NavigationArrow direction="right" label="صفحه قبل" disabled={page === 1} onClick={() => onChange(page - 1)} />
      {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => (
        <button className="blog-page-number" key={number} type="button" aria-current={page === number ? 'page' : undefined}
          aria-label={`صفحه ${number.toLocaleString('fa-IR')}`} onClick={() => onChange(number)}>{number.toLocaleString('fa-IR')}</button>
      ))}
      <NavigationArrow direction="left" label="صفحه بعد" disabled={page === pageCount} onClick={() => onChange(page + 1)} />
    </nav>
  )
}
