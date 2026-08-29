import { lockDiagram } from '../../data/projects'

/**
 * Concurrency, drawn honestly: three simultaneous writers, one row lock, three
 * serialised commits, one consistent state — then the push to every client.
 */
export function ConcurrencyLock() {
  const { requests, gate, serial, result, broadcast, note } = lockDiagram

  return (
    <figure className="dgm dgm--lock">
      <ul className="dgm__parallel">
        {requests.map((request) => (
          <li className="dgm__leaf" key={request.label}>
            <span className="dgm__leaf-label">{request.label}</span>
            <span className="dgm__leaf-meta">{request.meta}</span>
          </li>
        ))}
      </ul>

      <span className="dgm__drop dgm__drop--merge" aria-hidden="true" />

      <div className="dgm__gate">
        <span className="dgm__gate-label">{gate.label}</span>
        <span className="dgm__gate-meta">{gate.meta}</span>
      </div>

      <span className="dgm__drop" aria-hidden="true" />

      <ol className="dgm__serial">
        {serial.map((step, index) => (
          <li className="dgm__serial-step" key={step.label}>
            <span className="dgm__serial-idx" aria-hidden="true">
              {index + 1}
            </span>
            <span className="dgm__serial-label">{step.label}</span>
            <span className="dgm__leaf-meta">{step.meta}</span>
          </li>
        ))}
      </ol>

      <span className="dgm__drop" aria-hidden="true" />

      <div className="dgm__result">
        <span className="dgm__result-label">{result.label}</span>
        <span className="dgm__result-meta">{result.meta}</span>
      </div>

      <span className="dgm__drop" aria-hidden="true" />

      <div className="dgm__row">
        <span className="dgm__pill dgm__pill--steel">
          <span className="dgm__pill-label">{broadcast.label}</span>
          <span className="dgm__pill-meta">{broadcast.meta}</span>
        </span>
      </div>

      <figcaption className="dgm__caption">{note}</figcaption>
    </figure>
  )
}
