import { useEffect, useRef, useState } from 'react'

/**
 * One-shot visibility flag for scroll reveal. Unobserves after the first hit so
 * scrolling back up does not re-run the animation, and returns `true`
 * immediately when IntersectionObserver is unavailable — content must never
 * depend on an effect to become visible.
 */
export function useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null)

  // Decided at initialisation rather than in the effect: where there is no
  // IntersectionObserver, the content starts revealed instead of waiting for a
  // callback that will never fire.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, inView]
}
