import Container from '../layout/Container.jsx'
import CollectionCard from '../ui/CollectionCard.jsx'
import { collections } from '../../data/home.js'

export default function FeaturedCollections() {
  return (
    <section aria-label="خرید براساس قیمت و وزن" className="py-8">
      <Container>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {collections.map(({ title, src, query }) => (
            <CollectionCard key={query} title={title} src={src} to={`/shop?${query}`}/>
          ))}
        </div>
      </Container>
    </section>
  )
}
