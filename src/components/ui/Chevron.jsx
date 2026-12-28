const paths = {
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
}

// Geometric SVG paths keep their direction in RTL; text glyphs do not.
export default function Chevron({ direction = 'left', className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      className={`gold-chevron ${className}`.trim()}>
      <path d={paths[direction] ?? paths.left}/>
    </svg>
  )
}
