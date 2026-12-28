import { reactions } from '../../services/demoReviews.js'
import '../../styles/reaction-icons.css'

// A single, original brand icon family used anywhere a review reaction appears.
// The numeric reaction values and their saved scoring order remain unchanged.
const expressions = {
  angry: <>
    <path d="m11 13 5 2m13-2-5 2M12.5 18h1m13 0h1M14 27c2.8-4 9.2-4 12 0"/>
  </>,
  sad: <>
    <path d="M11 15c2.3-.1 3.8-1 5-2.7M24 12.3c1.2 1.7 2.7 2.6 5 2.7M13 18h.8M26.2 18h.8M15 27c2.5-3.6 7.5-3.6 10 0"/>
    <path className="brand-reaction-tear" d="M29 20.5c1.3 1.8 2.5 3.3 2.5 4.7a2.5 2.5 0 0 1-5 0c0-1.4 1.2-2.9 2.5-4.7Z"/>
  </>,
  neutral: <>
    <circle cx="13.5" cy="17.5" r="1.15" className="brand-reaction-eye"/>
    <circle cx="26.5" cy="17.5" r="1.15" className="brand-reaction-eye"/>
    <path d="M15.5 25h9"/>
  </>,
  smile: <>
    <circle cx="13.5" cy="17.5" r="1.15" className="brand-reaction-eye"/>
    <circle cx="26.5" cy="17.5" r="1.15" className="brand-reaction-eye"/>
    <path d="M13.5 24c3.4 4.3 9.6 4.3 13 0"/>
  </>,
  laugh: <>
    <path d="M10.8 17.5q2.7-4.5 5.4 0M23.8 17.5q2.7-4.5 5.4 0"/>
    <path className="brand-reaction-mouth" d="M12.2 22.8h15.6c-.7 5-3.8 7.4-7.8 7.4s-7.1-2.4-7.8-7.4Z"/>
    <path d="M15.5 26h9"/>
  </>,
  delighted: <>
    <path d="m10.5 14 5.7 3.2-5.7 3.2m19-6.4-5.7 3.2 5.7 3.2"/>
    <path className="brand-reaction-mouth" d="M13 22h14c0 5.6-2.6 8.7-7 8.7s-7-3.1-7-8.7Z"/>
    <path d="M16 26h8"/>
    <path className="brand-reaction-tear" d="M9 21c-1.6 1.7-2.7 3-2.7 4.1a2.2 2.2 0 1 0 4.4 0c0-1.1-.7-2.5-1.7-4.1ZM31 21c1.6 1.7 2.7 3 2.7 4.1a2.2 2.2 0 1 1-4.4 0c0-1.1.7-2.5 1.7-4.1Z"/>
  </>,
}

export default function ReviewReactionIcon({ value, size=28, decorative=false }) {
  const reaction = reactions[value]
  if (!reaction) return null
  return (
    <svg
      className="brand-reaction"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : reaction.title}
    >
      <circle className="brand-reaction-face" cx="20" cy="20" r="17.1"/>
      {expressions[reaction.id]}
    </svg>
  )
}
