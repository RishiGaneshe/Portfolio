import { dataAccess } from '../../data/experience'

/**
 * The read path at Compunic: two ways to answer a query — from cache, or from a
 * tuned query — sitting above the two stores that were actually optimised.
 */
export function DataAccess() {
  return (
    <figure className="dgm dgm--access">
      <div className="dgm__split">
        <div className="dgm__column dgm__column--steel">
          <span className="dgm__column-title">{dataAccess.cache.label}</span>
          <ul className="dgm__uses">
            {dataAccess.cache.uses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </div>

        <div className="dgm__column">
          <span className="dgm__column-title">{dataAccess.query.label}</span>
          <ul className="dgm__uses">
            {dataAccess.query.uses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
        </div>
      </div>

      <span className="dgm__drop dgm__drop--merge" aria-hidden="true" />

      <ul className="dgm__stores">
        {dataAccess.stores.map((store) => (
          <li className="dgm__store" key={store}>
            {store}
          </li>
        ))}
      </ul>

      <figcaption className="dgm__caption">
        Work that does not need the database does not reach it; work that does arrives with an
        index behind it.
      </figcaption>
    </figure>
  )
}
