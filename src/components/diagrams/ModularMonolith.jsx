import { hrmsDiagram } from '../../data/projects'

/**
 * HRClouds architecture schematic: a single plane-gated request entering the
 * modular monolith, backed by PostgreSQL and Redis, with asynchronous outbox
 * workers and scheduled jobs fanning out to external services.
 */
export function ModularMonolith() {
  const { edge, core, stores, drain, effects, note } = hrmsDiagram

  return (
    <figure className="dgm dgm--hrms">
      <div className="dgm__row">
        <span className="dgm__pill dgm__pill--edge">
          <span className="dgm__pill-label">{edge.label}</span>
          <span className="dgm__pill-meta">{edge.meta}</span>
        </span>
      </div>

      <span className="dgm__drop" aria-hidden="true" />

      <div className="dgm__box">
        <span className="dgm__box-title">{core.label}</span>
        <ul className="dgm__writes">
          {core.rows.map((row) => (
            <li className="dgm__write" key={row.label}>
              <span className="dgm__write-name">{row.label}</span>
              <span className="dgm__write-op">{row.meta}</span>
            </li>
          ))}
        </ul>
        <span className="dgm__box-note">{core.note}</span>
      </div>

      <span className="dgm__drop dgm__drop--fan dgm__drop--half" aria-hidden="true" />

      <ul className="dgm__stores">
        {stores.map((store) => (
          <li className="dgm__store" key={store.label}>
            <span className="dgm__leaf-label">{store.label}</span>
            <span className="dgm__leaf-meta">{store.meta}</span>
          </li>
        ))}
      </ul>

      <span className="dgm__drop dgm__drop--merge dgm__drop--half" aria-hidden="true" />

      <div className="dgm__row">
        <span className="dgm__pill dgm__pill--worker">
          <span className="dgm__pill-label">{drain.label}</span>
          <span className="dgm__pill-meta">{drain.meta}</span>
        </span>
      </div>

      <span className="dgm__drop dgm__drop--fan" aria-hidden="true" />

      <ul className="dgm__fan">
        {effects.map((effect) => (
          <li className="dgm__leaf" key={effect.label}>
            <span className="dgm__leaf-label">{effect.label}</span>
            <span className="dgm__leaf-meta">{effect.meta}</span>
          </li>
        ))}
      </ul>

      <figcaption className="dgm__caption">{note}</figcaption>
    </figure>
  )
}
