import Container from '../layout/Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import UserAvatar from '../ui/UserAvatar.jsx'
import { testimonials } from '../../data/home.js'

export default function Testimonials() {
  return (
    <section className="py-8">
      <Container>
        <SectionHeading title="نظرات مشتریان (نمونه)" href={null}/>
        <div className="grid gap-4 md:grid-cols-2 md:mx-11">
          {testimonials.map(item => (
            <article key={item.id} className="flex items-center gap-4 rounded-lg border border-[color:var(--color-border)] bg-white p-4">
              <UserAvatar authorId={item.authorId} photoUrl={item.photoUrl} name={item.name} className="w-[20%] max-w-[102px]" />
              <div><h3 className="text-sm font-semibold">{item.name}</h3><p className="mt-2 text-xs leading-6">{item.text}</p></div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
