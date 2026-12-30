// CSS and JS use the same OS preference. Read it when the interaction occurs
// rather than caching the value at module initialization.
export function prefersReducedMotion(win = typeof window !== 'undefined' ? window : undefined) {
  // Safe no-motion fallback for SSR/tests or browsers without matchMedia.
  return typeof win?.matchMedia !== 'function'
    || win.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function getMotionScrollBehavior(win) {
  return prefersReducedMotion(win) ? 'instant' : 'smooth'
}


// A gently eased, distance-aware return to the top of the homepage.
// Cancel immediately on user scroll intent, route change or another request.
export function scrollHomeToTop(win = typeof window !== 'undefined' ? window : undefined) {
  if (!win) return () => {}
  if (typeof win.requestAnimationFrame !== 'function') {
    win.scrollTo({ top: 0, left: 0, behavior: getMotionScrollBehavior(win) })
    return () => {}
  }

  let frame = 0
  let stopped = false
  let startedAt
  let from = 0
  let duration = 0
  const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'])
  const reduced = typeof win.matchMedia === 'function' ? win.matchMedia('(prefers-reduced-motion: reduce)') : null
  const ease = progress => progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2

  function stop() {
    if (stopped) return
    stopped = true
    if (frame) win.cancelAnimationFrame(frame)
    win.removeEventListener('wheel', stop)
    win.removeEventListener('touchstart', stop)
    win.removeEventListener('pointerdown', stop)
    win.removeEventListener('keydown', onKey)
  }
  function onKey(event) {
    if (scrollKeys.has(event.key)) stop()
  }
  function tick(now) {
    if (stopped) return
    // First frame occurs after closing the menu / releasing its scroll lock.
    if (startedAt === undefined) {
      startedAt = now
      from = Math.max(0, win.scrollY ?? 0)
      duration = Math.min(1100, Math.max(480, 420 + Math.sqrt(from) * 9))
    }
    if (!reduced || reduced.matches || from <= 1) {
      win.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      stop()
      return
    }
    const progress = Math.min(1, (now - startedAt) / duration)
    win.scrollTo({ top: Math.round(from * (1 - ease(progress))), left: 0, behavior: 'instant' })
    if (progress === 1) stop()
    else frame = win.requestAnimationFrame(tick)
  }

  win.addEventListener('wheel', stop, { passive: true })
  win.addEventListener('touchstart', stop, { passive: true })
  win.addEventListener('pointerdown', stop, { passive: true })
  win.addEventListener('keydown', onKey)
  frame = win.requestAnimationFrame(tick)
  return stop
}
