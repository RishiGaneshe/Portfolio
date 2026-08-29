import { defenseLayers } from '../../data/engineering'

/**
 * Security as layers a request passes through, outermost first. Stepped insets
 * rather than concentric rings — the nesting stays legible at 360px, which a
 * ring diagram would not.
 */
export function DefenseLayers() {
  return (
    <figure className="shield">
      <ol className="shield__list">
        {defenseLayers.map((layer, index) => (
          <li
            className="shield__layer"
            key={layer.id}
            style={{ '--depth': index }}
          >
            <div className="shield__head">
              <span className="shield__name">{layer.name}</span>
              <span className="shield__mech">{layer.mechanism}</span>
            </div>
            <p className="shield__detail">{layer.detail}</p>
          </li>
        ))}
      </ol>

      <figcaption className="dgm__caption">
        Outermost first. Each layer assumes the one outside it may have failed.
      </figcaption>
    </figure>
  )
}
