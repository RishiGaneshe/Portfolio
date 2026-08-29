import { useEffect, useState } from 'react'

/**
 * Reports which section owns the viewport, for the nav and the trace spine.
 * The rootMargin band collapses the viewport to a thin horizontal strip a little
 * above centre, so exactly one section is "current" at a time — no flicker
 * between two adjacent sections both being 50% visible.
 */
export function useActiveSection(ids, { offset = 0 } = {}) {
  const [active, setActive] = useState(ids[0] ?? null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node) => node !== null)

    if (nodes.length === 0) return

    const visible = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top)
          else visible.delete(entry.target.id)
        }

        if (visible.size === 0) {
          // The hero fills the frame above the first section, so the band is
          // empty there and no node should hold the light — otherwise the brand
          // link's jump to #top leaves whatever was current still lit. Below
          // that, holding the last section is what keeps the gaps between bands
          // from flickering.
          if (window.scrollY < nodes[0].offsetTop) setActive(ids[0] ?? null)
          return
        }

        // Highest section in the band wins, matching reading order.
        const [topId] = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]
        setActive(topId)
      },
      { rootMargin: `-${offset + 45}% 0px -50% 0px`, threshold: 0 },
    )

    for (const node of nodes) observer.observe(node)
    return () => observer.disconnect()
  }, [ids, offset])

  return active
}
