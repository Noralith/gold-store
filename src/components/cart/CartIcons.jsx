import Chevron from '../ui/Chevron.jsx'

export default function CartIcon({ name, className = '' }) {
  if (['left', 'right', 'down', 'up'].includes(name)) return <Chevron direction={name} className={className}/>
  const paths = {
    cart: <><path d="M3 4h2l2.2 11.2h10.9L21 8H6"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></>,
    close: <><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m9 9 6 6m0-6-6 6"/></>,
    trash: <><path d="M5 7h14m-9-3h4l1 3M7 7l1 13h8l1-13M10 10v6m4-6v6"/></>,
    refresh: <><path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  }
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
