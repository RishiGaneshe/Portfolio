import { principles } from '../data/profile'
import { reliability } from '../data/engineering'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { DefenseLayers } from '../components/diagrams/DefenseLayers'
import { LayerExplorer } from '../components/diagrams/LayerExplorer'
import { RequestPath } from '../components/diagrams/RequestPath'

export function Engineering() {
  return (
    <section className="section section--raise" id="engineering" aria-labelledby="engineering-title">
      <div className="container container--wide">
        <SectionHeader
          num="04"
          kicker="Engineering"
          title="How I think about a system"
          titleId="engineering-title"
          lede="Principles first, then the layers a request travels through, then the specific failure each pattern exists to stop."
        />

        <Reveal as="ul" className="principles">
          {principles.map((principle, index) => (
            <li className="principle" key={principle.title} style={{ '--reveal-delay': `${index * 40}ms` }}>
              <h3 className="principle__title">{principle.title}</h3>
              <p className="principle__body">{principle.body}</p>
            </li>
          ))}
        </Reveal>

        <div className="eng__split">
          <Reveal className="eng__block">
            <h3 className="eng__title">The path a request takes</h3>
            <p className="eng__note">
              Each layer has one job, and each one assumes the layer above it may have been wrong.
            </p>
            <RequestPath />
          </Reveal>

          <Reveal className="eng__block" delay={80}>
            <h3 className="eng__title">Seven layers, in detail</h3>
            <p className="eng__note">
              Open a layer for what is actually built there — every point maps to shipped work.
            </p>
            <LayerExplorer />
          </Reveal>
        </div>

        <Reveal className="eng__block eng__block--wide">
          <h3 className="eng__title">Failure modes, and what stops them</h3>
          <p className="eng__note">
            Retries, duplicates, races and partial writes are traffic, not edge cases. Each row is a
            pattern used in the work above.
          </p>

          <ul className="failures">
            {reliability.map((row) => (
              <li className="failure" key={row.failure}>
                <span className="failure__mode">{row.failure}</span>
                <span className="failure__pattern">{row.pattern}</span>
                <p className="failure__detail">{row.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="eng__block eng__block--wide">
          <h3 className="eng__title">Security, as layers</h3>
          <p className="eng__note">
            Authentication, authorization and invalidation are architecture decisions, not
            middleware added at the end.
          </p>
          <DefenseLayers />
        </Reveal>
      </div>
    </section>
  )
}
