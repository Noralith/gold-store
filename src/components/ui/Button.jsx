const baseClass = `
  inline-flex items-center justify-center gap-2
  rounded-[var(--radius-card)]
  px-6 py-3
  bg-[color:var(--color-button)]
  text-[color:var(--color-white)]
  enabled:cursor-pointer
  enabled:hover:bg-[color:var(--color-button-hover)]
  enabled:active:bg-[color:var(--color-button-active)]
  disabled:bg-[color:var(--color-button-disabled)]
  disabled:text-[color:var(--color-text-dark)]
  [transition:background-color_var(--transition)]
  motion-reduce:transition-none
`

export default function Button({
  children,
  type = 'button',
  disabled = false,
  isLoading = false,
  loadingLabel = '\u062f\u0631 \u062d\u0627\u0644 \u0627\u0646\u062c\u0627\u0645...',
  className = '',
  ...props
}) {
  const cursorClass = isLoading
    ? 'cursor-wait'
    : disabled
      ? 'cursor-not-allowed'
      : 'cursor-pointer'

  return (
    <button {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`${baseClass} ${cursorClass} ${className}`.trim()}
    >
      {isLoading ? (
        <>
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
          />
          {loadingLabel}
        </>
      ) : children}
    </button>
  )
}
