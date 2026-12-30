import { useState } from 'react'
import Container from '../layout/Container.jsx'
import ActionLink from '../ui/ActionLink.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import NavigationArrow from '../ui/NavigationArrow.jsx'
import { discountProducts, newProducts } from '../../data/home.js'
import SectionHeading from './SectionHeading.jsx'
import SectionMarker from './SectionMarker.jsx'

export default function ProductSection({ title, variant = 'new' }) {
  const [offset, setOffset] = useState(0)
  const [sort, setSort] = useState('newest')
  const products = variant === 'discount' ? discountProducts : newProducts
  const ordered = sort === 'bestselling' ? [...products].reverse() : products
  const items = ordered.map((_, index) => ordered[(index + offset) % ordered.length])
  const shift = delta => setOffset(value => (value + delta + ordered.length) % ordered.length)

  return (
    <section className="py-7 sm:py-8">
      <Container>
        {variant === 'discount' ? <SectionHeading title={<>محصولات <span className="text-[color:var(--color-primary)]">دارای تخفیف</span></>} href="/shop?discount=1&sort=discount"/> : (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-sm font-semibold sm:text-base">
              <SectionMarker/>
              <button type="button" aria-pressed={sort === 'newest'} onClick={() => { setSort('newest'); setOffset(0) }} className={`cursor-pointer border-b-2 pb-2 ${sort === 'newest' ? 'border-[color:var(--color-primary)]' : 'border-transparent'}`}>{title}</button>
              <button type="button" aria-pressed={sort === 'bestselling'} onClick={() => { setSort('bestselling'); setOffset(0) }} className={`cursor-pointer border-b-2 pb-2 ${sort === 'bestselling' ? 'border-[color:var(--color-primary)]' : 'border-transparent'}`}>پرفروش‌ترین‌ها</button>
            </div>
            <ActionLink to={`/shop?sort=${sort}`} size="compact">بیشتر</ActionLink>
          </div>
        )}
        <div className="flex items-center gap-2">
          <NavigationArrow direction="right" label="محصولات قبلی" onClick={() => shift(-1)} visibility="desktop"/>
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {items.map(product => <ProductCard key={product.id} product={product} showDiscount={variant === 'discount'} destination={`/shop?product=${encodeURIComponent(product.id)}`}/>)}
          </div>
          <NavigationArrow direction="left" label="محصولات بعدی" onClick={() => shift(1)} visibility="desktop"/>
        </div>
        <div className="mt-3 flex justify-center gap-2 sm:hidden">
          <NavigationArrow direction="right" label="محصولات قبلی" onClick={() => shift(-1)}/>
          <NavigationArrow direction="left" label="محصولات بعدی" onClick={() => shift(1)}/>
        </div>
      </Container>
    </section>
  )
}
