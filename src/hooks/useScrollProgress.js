import { useEffect } from 'react'

/**
 * Writes document scroll progress (0 → 1) into a CSS custom property on <html>
 * instead of React state. The spine fill and the nav rule are pure CSS
 * consumers of it, so scrolling never triggers a re-render — one passive
 * listener, one rAF, no reconciliation.
 */
export function useScrollProgressVar(name = '--scroll') {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0

    const measure = () => {
      frame = 0
      const scrollable = root.scrollHeight - window.innerHeight
      const value = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      root.style.setProperty(name, value.toFixed(4))
    }

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) window.cancelAnimationFrame(frame)
      root.style.removeProperty(name)
    }
  }, [name])
}
