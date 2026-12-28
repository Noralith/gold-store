import ActionLink from '../ui/ActionLink.jsx'

export default function SectionHeading({ title, action = 'بیشتر', href = '/shop' }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="flex items-center gap-0"><span className="size-4 rounded-full bg-[color:var(--color-border)]"/><span className="h-px w-3 bg-[color:var(--color-border)]"/><span className="h-10 w-px bg-[color:var(--color-border)]"/></span>
        <h2 className="text-base font-semibold sm:text-xl">{title}</h2>
      </div>
      {href && <ActionLink to={href} size="compact" className="shrink-0">{action}</ActionLink>}
    </div>
  )
}
