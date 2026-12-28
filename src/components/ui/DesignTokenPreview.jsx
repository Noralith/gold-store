import { useState } from 'react'
import Button from './Button.jsx'

const colors = [
  { title: 'پس‌زمینه اصلی', token: '--color-bg' },
  { title: 'طلایی اصلی', token: '--color-primary' },
  { title: 'حاشیه‌ها', token: '--color-border' },
  { title: 'متن اصلی', token: '--color-text' },
  { title: 'متن تیره', token: '--color-text-dark' },
  { title: 'سفید', token: '--color-white' },
]

export default function DesignTokenPreview() {
  const [clicks, setClicks] = useState(0)

  return (
    <section className="mx-auto max-w-5xl space-y-8 p-6">
      <h2 className="text-2xl font-bold">
        پیش‌نمایش آزمایشی سیستم طراحی
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {colors.map(({ title, token }) => (
          <div
            key={token}
            className="overflow-hidden rounded-[var(--radius-card)] border border-[color:var(--color-border)]"
          >
            <div
              className="h-24"
              style={{ backgroundColor: `var(${token})` }}
            />

            <div className="space-y-1 p-4">
              <p>{title}</p>
              <p dir="ltr" className="text-sm">{token}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Button onClick={() => setClicks((value) => value + 1)}>
          دکمه فعال
        </Button>

        <Button disabled>
          دکمه غیرفعال
        </Button>

        <Button isLoading>
          دکمه در حال بارگذاری
        </Button>
      </div>

      <p aria-live="polite">
        تعداد کلیک آزمایشی: {clicks.toLocaleString('fa-IR')}
      </p>
    </section>
  )
}
