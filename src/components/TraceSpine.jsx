import { sections } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = sections.map((section) => section.id)

/**
 * The trace spine: a hairline in the left gutter that fills as the page is read,
 * with one node per section — the request descending through the layers, which
 * is the metaphor the whole page is built on.
 *
 * Deliberately decorative and non-interactive: the nav already exposes these
 * links, so duplicating them here would only add noise for screen readers.
 */
export function TraceSpine() {
  const active = useActiveSection(ids)

  return (
    <div className="spine" aria-hidden="true">
      <div className="spine__rail">
        <span className="spine__fill" />
      </div>

      <ul className="spine__nodes">
        {sections.map((section) => (
          <li
            key={section.id}
            className={active === section.id ? 'spine__node is-active' : 'spine__node'}
          >
            <span className="spine__dot" />
            <span className="spine__num">{section.num}</span>
            <span className="spine__label">{section.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
