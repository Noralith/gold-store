import { useState, useSyncExternalStore } from 'react'
import { getDemoPhoto, resolveAvatarPhoto, subscribeDemoPhoto } from '../../services/profilePhoto.js'

const emptyServerPhoto = () => null

function AvatarContent({ src, label }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return <img src={src} alt={label} onError={() => setFailed(true)} className="block h-full w-full object-cover" />
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="size-[68%]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="21" r="11" fill="currentColor" fillOpacity=".15" />
      <path d="M12 54c0-11.5 9-18 20-18s20 6.5 20 18" fill="currentColor" fillOpacity=".15" />
    </svg>
  )
}

// authorId belongs to the actual avatar owner, not to the visiting user.
export default function UserAvatar({ authorId, photoUrl = null, name = '', className = '' }) {
  const demoPhoto = useSyncExternalStore(subscribeDemoPhoto, getDemoPhoto, emptyServerPhoto)
  const src = resolveAvatarPhoto(authorId, photoUrl, demoPhoto)
  const label = name ? `تصویر پروفایل ${name}` : 'تصویر پروفایل'
  return (
    <span role="img" aria-label={label} className={`inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-bg)] text-[color:var(--color-primary)] ${className}`}>
      <AvatarContent key={src || 'default'} src={src} label="" />
    </span>
  )
}
