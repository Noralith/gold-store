import Container from '../layout/Container.jsx'
import ActionLink from '../ui/ActionLink.jsx'

export default function Hero() {
  return (
    <section className="pt-6 pb-5">
      <Container>
        <div className="grid grid-cols-2 items-center gap-3 sm:gap-6 md:gap-8 md:grid-cols-[minmax(0,44fr)_minmax(0,63fr)] lg:gap-12">
          <div className="relative text-right md:mr-2 md:pr-7">
            <div aria-hidden="true" className="absolute inset-y-4 right-0 hidden w-px bg-[color:var(--color-border)] md:block">
              <span className="absolute right-0 top-0 size-4 translate-x-1/2 rounded-full bg-[color:var(--color-border)]"/>
              <span className="absolute right-0 top-1/2 size-4 translate-x-1/2 rounded-full bg-[color:var(--color-border)]"/>
              <span className="absolute right-0 bottom-0 size-4 translate-x-1/2 rounded-full bg-[color:var(--color-border)]"/>
            </div>
            <h1 className="text-[clamp(0.875rem,4.2vw,1.5rem)] leading-[1.55] md:text-[clamp(1.7rem,3.3vw,2.9rem)] md:leading-[1.7] font-bold">زیبایی که می‌درخشد،<br/>ارزشی که می‌ماند.</h1>
            <p className="mt-2 text-[clamp(0.8125rem,3.3vw,1rem)] max-md:leading-[1.75] sm:mt-4 md:mt-8 md:text-xl lg:text-[25px]">ترکیبی از هنر، ظرافت و اصالت؛ برای انتخابی که هم زیباست و هم ارزشمند.</p>
            <ActionLink to="/shop" className="mt-3 px-3 py-3 sm:mt-5 sm:px-6 md:mt-7 lg:mt-12">ورود به فروشگاه</ActionLink>
          </div>
          <div dir="ltr" className="grid grid-cols-2 items-start">
            <img src={`${import.meta.env.BASE_URL}assets/images/figma-home/hero-left.svg`} alt="ترکیب زیورآلات طلایی" width="320" height="380" className="block h-auto w-full"/>
            <img src={`${import.meta.env.BASE_URL}assets/images/figma-home/hero-right.svg`} alt="گردنبند طلا در ترکیب‌بندی هنری" width="320" height="380" className="-ml-[3%] mt-[59%] block h-auto w-full"/>
          </div>
        </div>
      </Container>
    </section>
  )
}
