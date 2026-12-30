import Container from '../layout/Container.jsx'
import { benefits } from '../../data/home.js'

export default function Benefits() {
  return (
    <section className="py-3">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-border)] bg-[color:var(--color-border)] sm:grid-cols-4">
          {benefits.map(item => (
            <div key={item.title} className="flex min-h-[112px] flex-col items-center justify-center gap-2 bg-[color:var(--color-bg)] px-2 py-3 text-center">
              <img src={`${import.meta.env.BASE_URL}assets/images/figma-home/benefit-${item.icon}.svg`} alt="" width="56" height="56" className="size-12 sm:size-14"/>
              <span className="text-xs font-medium sm:text-sm">{item.title}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
