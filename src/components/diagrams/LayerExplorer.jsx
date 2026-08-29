import { useState } from 'react'
import { layers } from '../../data/engineering'
import { Plus } from '../icons'

/**
 * The seven layers, disclosed one at a time. Standard button + aria-expanded +
 * region pattern: the summary is always readable, the detail is opt-in, and
 * nothing depends on hover.
 */
export function LayerExplorer() {
  const [open, setOpen] = useState(layers[0].id)

  return (
    <ul className="layers">
      {layers.map((layer) => {
        const isOpen = open === layer.id

        return (
          <li className={isOpen ? 'layer is-open' : 'layer'} key={layer.id}>
            <h3 className="layer__head">
              <button
                type="button"
                className="layer__btn"
                aria-expanded={isOpen}
                aria-controls={`layer-${layer.id}`}
                onClick={() => setOpen(isOpen ? null : layer.id)}
              >
                <span className="layer__num" aria-hidden="true">
                  {layer.num}
                </span>
                <span className="layer__name">{layer.name}</span>
                <span className="layer__summary">{layer.summary}</span>
                <Plus className="layer__icon" open={isOpen} />
              </button>
            </h3>

            <div className="layer__panel" id={`layer-${layer.id}`} hidden={!isOpen}>
              <ul className="layer__points">
                {layer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
