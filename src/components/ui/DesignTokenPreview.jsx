import { useState } from 'react'

const colors = [
  { title: 'پس‌زمینه اصلی', token: '--color-bg' },
  { title: 'طلایی اصلی', token: '--color-primary' },
  { title: 'حاشیه‌ها', token: '--color-border' },
  { title: 'متن اصلی', token: '--color-text' },
  { title: 'متن تیره', token: '--color-text-dark' },
  { title: 'سفید', token: '--color-white' },
]

const buttonClass = `
  rounded-[var(--radius-card)]
  px-6 py-3
  bg-[color:var(--color-button)]
  text-[color:var(--color-white)]
  enabled:hover:bg-[color:var(--color-button-hover)]
  enabled:active:bg-[color:var(--color-button-active)]
  disabled:bg-[color:var(--color-button-disabled)]
  disabled:text-[color:var(--color-text-dark)]
  enabled:cursor-pointer disabled:cursor-not-allowed
  [transition:background-color_var(--transition)]
  motion-reduce:transition-none
`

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
        <button
          type="button"
          className={buttonClass}
          onClick={() => setClicks((value) => value + 1)}
        >
          دکمه آزمایشی
        </button>

        <button type="button" className={buttonClass} disabled>
          دکمه غیرفعال
        </button>
      </div>

      <p aria-live="polite">
        تعداد کلیک آزمایشی: {clicks.toLocaleString('fa-IR')}
      </p>
    </section>
  )
}
