import { Link } from 'react-router-dom'
import Container from '../layout/Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { categories } from '../../data/home.js'

export default function Categories() {
  return (
    <section id="categories" className="py-10 sm:py-14">
      <Container>
        <SectionHeading title={<><span className="text-[color:var(--color-primary)]">دسته‌بندی</span> محصولات</>} href={null}/>
        <div className="grid grid-cols-2 justify-items-center gap-x-3 gap-y-5 sm:grid-cols-3 md:grid-cols-5 lg:gap-x-8 lg:mt-10">
          {categories.map(item => (
            <Link to={`/category/${item.slug}`} key={item.slug} className="gold-category-card group flex w-full max-w-[174px] flex-col border border-[color:var(--color-border)] bg-white/70 p-[10px] text-center" style={{borderRadius: '50% 50% 7px 7px / 43% 43% 7px 7px'}}>
              <span className="gold-category-image"><img src={item.src} alt={item.title} loading="lazy" width="148" height="96" className="block h-auto w-full"/></span>
              <h3 className="my-3 text-xs font-medium sm:text-sm">{item.title}</h3>
              <span className="mt-auto block rounded-[5px] border border-[color:var(--color-border)] bg-[color:var(--color-button)] px-3 py-1.5 text-xs text-white shadow-[inset_0_0_0_3px_var(--color-button),inset_0_0_0_4px_var(--color-white)] group-hover:bg-[color:var(--color-button-hover)]">خرید</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
