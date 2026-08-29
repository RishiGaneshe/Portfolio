import { outboxDiagram } from '../../data/projects'

/**
 * The outbox guarantee, drawn as three bands: the request that carries an
 * idempotency key, the single transaction that writes state *and* event, and the
 * worker that delivers to the outside world afterwards.
 */
export function TransactionOutbox() {
  const { edge, txn, drain, effects, note } = outboxDiagram

  return (
    <figure className="dgm dgm--outbox">
      <div className="dgm__row">
        <span className="dgm__pill dgm__pill--edge">
          <span className="dgm__pill-label">{edge.label}</span>
          <span className="dgm__pill-meta">{edge.meta}</span>
        </span>
      </div>

      <span className="dgm__drop" aria-hidden="true" />

      <div className="dgm__box">
        <span className="dgm__box-title">{txn.label}</span>
        <ul className="dgm__writes">
          {txn.rows.map((row) => (
            <li className="dgm__write" key={row.label}>
              <span className="dgm__write-name">{row.label}</span>
              <span className="dgm__write-op">{row.meta}</span>
            </li>
          ))}
        </ul>
        <span className="dgm__box-note">commit or nothing</span>
      </div>

      <span className="dgm__drop" aria-hidden="true" />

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
