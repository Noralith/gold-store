import { useState } from 'react'
import ActionLink from '../ui/ActionLink.jsx'
import NavigationArrow from '../ui/NavigationArrow.jsx'
import ShopProductCard from '../shop/ShopProductCard.jsx'
import { similarProducts } from '../../data/productDetail.js'

export default function RelatedProducts({ product }) {
  const items = similarProducts(product)
  const [page,setPage] = useState(0)
  const pageSize = 4
  const pageCount = Math.ceil(items.length/pageSize)
  if (!items.length) return null
  return (
    <section className="pd-related" aria-label="محصولات مرتبط">
      <div className="pd-related-heading">
        <h2 className="pd-dot-title">محصولات مرتبط</h2>
        <ActionLink to={`/category/${product.category}`} size="compact">بیشتر</ActionLink>
      </div>
      <div className="pd-related-carousel">
        <NavigationArrow direction="right" label="محصولات قبلی" appearance="filled" disabled={page===0} onClick={()=>setPage(v=>v-1)}/>
        <div className="pd-related-grid">{items.slice(page*pageSize,page*pageSize+pageSize).map(item=><ShopProductCard key={item.id} product={item}/>)}</div>
        <NavigationArrow direction="left" label="محصولات بعدی" appearance="filled" disabled={page>=pageCount-1} onClick={()=>setPage(v=>v+1)}/>
      </div>
    </section>
  )
}
