import Container from '../layout/Container.jsx'
import ActionLink from '../ui/ActionLink.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function BrandIntroduction() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="grid items-center gap-7 md:grid-cols-[minmax(0,42fr)_minmax(0,68fr)]">
          <div className="relative mx-auto w-full max-w-[418px]" style={{aspectRatio: '418 / 445'}}>
            <img src={`${import.meta.env.BASE_URL}assets/images/figma-home/about-back.svg`} alt="جزئیات زیورآلات" loading="lazy" className="absolute top-0 right-0 block h-auto w-[59.6%]"/>
            <img src={`${import.meta.env.BASE_URL}assets/images/figma-home/about-front.svg`} alt="زیورآلات در استایل روزانه" loading="lazy" className="absolute bottom-0 left-0 block h-auto w-[59%]"/>
          </div>
          <div className="text-right">
            <SectionHeading title="چرا گالری طلای ما" href={null}/>
            <h3 className="mt-4 text-sm font-medium sm:text-base">زیبایی، اصالت و اعتماد در کنار هم</h3>
            <p className="mt-6 text-sm leading-9">ما باور داریم طلا تنها یک زیور نیست؛ بلکه ارزشی ماندگار و خاطره‌ای همیشگی است. تلاش ما این است که با ارائه محصولات باکیفیت، طرح‌های چشم‌نواز و تضمین اصالت کالا، تجربه‌ای متفاوت و مطمئن از خرید طلا برای شما رقم بزنیم. در کنار شما هستیم تا انتخابی زیبا، آگاهانه و ارزشمند داشته باشید.</p>
            <ActionLink to="/about" className="mt-6">درباره ما / مجموعه‌ها</ActionLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
