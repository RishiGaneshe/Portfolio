import { requestBranches, requestPath } from '../../data/engineering'

/**
 * The vertical slice a request travels, with the two branches that hang off it.
 * Rendered as an ordered list of layers; branches are attached to the step they
 * belong to so the reading order still makes sense without the visual.
 */
export function RequestPath() {
  const branchAt = new Map(requestBranches.map((branch) => [branch.at, branch]))

  return (
    <figure className="rpath">
      <ol className="rpath__track">
        {requestPath.map((step, index) => {
          const branch = branchAt.get(index)

          return (
            <li className="rpath__step" key={step.label}>
              <div className="rpath__main">
                <span className="rpath__idx" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="rpath__label">{step.label}</span>
                <span className="rpath__meta">{step.meta}</span>
              </div>

              {branch ? (
                <div className="rpath__branch">
                  <span className="rpath__branch-line" aria-hidden="true" />
                  <span className="rpath__branch-body">
                    <span className="rpath__branch-label">{branch.label}</span>
                    <span className="rpath__meta">{branch.meta}</span>
                  </span>
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>

      <figcaption className="dgm__caption">
        One request, five layers. Redis sits beside the application layer; events leave through
        the outbox after the transaction commits.
      </figcaption>
    </figure>
  )
}
