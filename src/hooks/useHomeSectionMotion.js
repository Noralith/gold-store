import { useEffect, useRef } from 'react'

/**
 * One viewport reading line decides the active home section, even when a
 * section is taller than the viewport. Only update attributes on a change;
 * don't re-render the product grids on every scroll event.
 */
export default function useHomeSectionMotion() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const sections = [...root.children].filter(element => element.tagName === 'SECTION')
    const header = document.querySelector('[data-site-header]')
    let active = null
    let frame = 0

    function update() {
      frame = 0
      const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0)
      const height = window.innerHeight
      const readingLine = Math.min(height - 1, top + Math.max(0, height - top) * 0.3)
      const next = sections.find(section => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= readingLine && bounds.bottom > readingLine
      }) ?? null
      if (next === active) return
      active?.removeAttribute('data-home-active')
      next?.setAttribute('data-home-active', '')
      active = next
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    // Only animate sections that arrive from below the initial viewport, once.
    // Content is never hidden while waiting for JS or an observer.
    let revealObserver
    if (typeof IntersectionObserver !== 'undefined') {
      revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-home-entered', '')
          revealObserver.unobserve(entry.target)
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 })
      sections.filter(section => section.getBoundingClientRect().top >= window.innerHeight)
        .forEach(section => revealObserver.observe(section))
    }

    const sizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    if (sizeObserver) {
      sections.forEach(section => sizeObserver.observe(section))
      if (header) sizeObserver.observe(header)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
      revealObserver?.disconnect()
      sizeObserver?.disconnect()
      sections.forEach(section => {
        section.removeAttribute('data-home-active')
        section.removeAttribute('data-home-entered')
      })
    }
  }, [])

  return rootRef
}
