import ActionLink from '../ui/ActionLink.jsx'
import SectionMarker from './SectionMarker.jsx'

export default function SectionHeading({ title, action = 'بیشتر', href = '/shop' }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <SectionMarker/>
        <h2 className="text-base font-semibold sm:text-xl">{title}</h2>
      </div>
      {href && <ActionLink to={href} size="compact" className="shrink-0">{action}</ActionLink>}
    </div>
  )
}
