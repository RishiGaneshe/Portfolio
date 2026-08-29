import { clusters, focusNow, integrations } from '../data/stack'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

export function Capabilities() {
  return (
    <section className="section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="container container--wide">
        <SectionHeader
          num="05"
          kicker="Capabilities"
          title="Tools, grouped by the job they do"
          titleId="capabilities-title"
          lede="Every group names where it was used, so the claim is checkable. No proficiency bars — a percentage next to a database is not information."
        />

        <ul className="clusters">
          {clusters.map((cluster, index) => (
            <Reveal as="li" className="cluster" key={cluster.id} delay={(index % 3) * 60}>
              <h3 className="cluster__name">{cluster.name}</h3>

              <ul className="cluster__items">
                {cluster.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="cluster__where">
                <span className="label">Where</span>
                {cluster.where}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="stack-foot">
          <div className="stack-foot__block">
            <span className="label">Integrations</span>
            <p className="stack-foot__list">{integrations.join(' · ')}</p>
          </div>

          <div className="stack-foot__block">
            <span className="label">{focusNow.label}</span>
            <p className="stack-foot__list stack-foot__list--accent">{focusNow.items.join(' · ')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
