import Chevron from './Chevron.jsx'
import '../../styles/shared-actions.css'

export default function NavigationArrow({ direction, label, onClick, disabled = false, className = '', visibility = 'all', appearance = 'outline' }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} disabled={disabled}
      className={`gold-nav-arrow gold-nav-${appearance} gold-nav-${visibility} ${className}`.trim()}>
      <Chevron direction={direction}/>
    </button>
  )
}
