import { Link } from 'react-router-dom'
import '../../styles/collection-card.css'

// Shared card for price/weight collections. One overlay and title layout
// applies to every item, while the actual Figma photo and query stay unchanged.
export default function CollectionCard({ title, src, to }) {
  return (
    <Link to={to} className="collection-card">
      <img src={src} alt="" loading="lazy" width="265" height="391" className="collection-card-image"/>
      <span className="collection-card-overlay" aria-hidden="true"/>
      <span className="collection-card-title">{title}</span>
    </Link>
  )
}
