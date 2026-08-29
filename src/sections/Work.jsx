import { deployPath, experience } from '../data/experience'
import { Chips } from '../components/Chips'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { DataAccess } from '../components/diagrams/DataAccess'
import { Flow } from '../components/diagrams/Flow'
import { ArrowUpRight } from '../components/icons'

function WorkDiagram({ kind }) {
  if (kind === 'deploy') {
    return (
      <Flow
        nodes={deployPath}
        caption="Every release takes the same path — committed code, built image, proxied and served."
      />
    )
  }

  if (kind === 'dataAccess') return <DataAccess />
  return null
}

export function Work() {
  return (
    <section className="section section--raise" id="work" aria-labelledby="work-title">
      <div className="container container--wide">
        <SectionHeader
          num="02"
          kicker="Work"
          title="Where the work has been done"
          titleId="work-title"
          lede="Two roles, one direction: from optimising the read path to owning production APIs and the route they take to deployment."
        />

        <ol className="work">
          {experience.map((role, index) => (
            <Reveal as="li" className="work__item" key={role.company} delay={index * 60}>
              <div className="work__meta">
                <span className="work__period label">{role.period}</span>
                {role.current ? <span className="work__badge">Current</span> : null}
                <span className="work__location">{role.location}</span>
              </div>

              <div className="work__body">
                <h3 className="work__role">{role.role}</h3>
                <p className="work__company">
                  <a className="xlink" href={role.url} target="_blank" rel="noreferrer noopener">
                    {role.company}
                    <ArrowUpRight />
                  </a>
                </p>

                <p className="work__summary">{role.summary}</p>

                <ul className="work__points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <Chips items={role.stack} label={`${role.shortName} stack`} className="work__chips" />
              </div>

              <div className="work__diagram">
                <WorkDiagram kind={role.diagram} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
