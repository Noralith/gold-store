import useFavorite from '../../hooks/useFavorite.js'

export default function FavoriteButton({ productId, className, iconClassName, rounded = false }) {
  const [favorite, toggleFavorite] = useFavorite(productId)

  return (
    <button
      type="button"
      className={className}
      aria-label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
      aria-pressed={favorite}
      onClick={toggleFavorite}
    >
      <svg
        viewBox="0 0 24 24"
        className={iconClassName}
        aria-hidden="true"
        fill={favorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap={rounded ? 'round' : undefined}
        strokeLinejoin={rounded ? 'round' : undefined}
      >
        <path d="M20.8 8.7c0 3.3-7.1 8-8.8 9.3-1.7-1.3-8.8-6-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z"/>
      </svg>
    </button>
  )
}
