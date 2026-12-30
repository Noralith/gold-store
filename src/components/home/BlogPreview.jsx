import { Link } from 'react-router-dom'
import Container from '../layout/Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import { articles } from '../../data/home.js'

export default function BlogPreview() {
  return (
    <section className="py-8">
      <Container>
        <SectionHeading title="وبلاگ" href="/blog"/>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {articles.map(article => (
            <article key={article.id} className="gold-home-blog-card overflow-hidden rounded-lg border border-[color:var(--color-border)] bg-white/70">
              <Link className="gold-home-blog-image" to={`/blog/${article.id}`}><img src={article.image} alt="" loading="lazy" width="248" height="230" className="block h-auto w-full"/></Link>
              <div className="p-3 text-center">
                <h3 className="text-xs leading-6 sm:text-sm">{article.title}</h3>
                <Link to={`/blog/${article.id}`} className="mt-2 inline-block text-xs text-[color:var(--color-button)] underline underline-offset-2">ادامه مطلب</Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
