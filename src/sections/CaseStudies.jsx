import { projects, ragPipeline } from '../data/projects'
import { Chips } from '../components/Chips'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { Tabs } from '../components/Tabs'
import { ConcurrencyLock } from '../components/diagrams/ConcurrencyLock'
import { Flow } from '../components/diagrams/Flow'
import { ModularMonolith } from '../components/diagrams/ModularMonolith'
import { TransactionOutbox } from '../components/diagrams/TransactionOutbox'
import { ArrowUpRight } from '../components/icons'

function CaseDiagram({ kind }) {
  if (kind === 'outbox') return <TransactionOutbox />
  if (kind === 'lock') return <ConcurrencyLock />
  if (kind === 'hrms') return <ModularMonolith />
  if (kind === 'rag') {
    return (
      <Flow
        nodes={ragPipeline}
        tone="steel"
        caption="Ingestion and retrieval are the same pipeline read in two directions."
      />
    )
  }
  return null
}

export function CaseStudies() {
  return (
    <section className="section" id="case-studies" aria-labelledby="case-studies-title">
      <div className="container container--wide">
        <SectionHeader
          num="03"
          kicker="Case studies"
          title="Four systems, and the decisions inside them"
          titleId="case-studies-title"
          lede="Problem, constraint, architecture, and the failure each design exists to prevent. Open a tab for the detail an interviewer would ask for."
        />

        <div className="cases">
          {projects.map((project) => (
            <Reveal as="article" className="case" key={project.num}>
              <header className="case__head">
                <div className="case__ident">
                  <span className="case__num">{project.num}</span>
                  <span className="label label--accent">{project.focus}</span>
                </div>

                <h3 className="case__name">{project.name}</h3>

                {project.links.length > 0 ? (
                  <p className="case__links">
                    {project.links.map((link) => (
                      <a
                        className="xlink"
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.label}
                        <ArrowUpRight />
                      </a>
                    ))}
                  </p>
                ) : null}
              </header>

              <div className="case__body">
                <div className="case__narrative">
                  <p className="case__problem">{project.problem}</p>

                  <div className="case__challenge">
                    <span className="label">The engineering problem</span>
                    <p>{project.challenge}</p>
                  </div>

                  <Chips
                    items={project.stack}
                    label={`${project.shortName} stack`}
                    className="case__chips"
                  />
                </div>

                <div className="case__diagram">
                  <CaseDiagram kind={project.diagram} />
                </div>
              </div>

              <Tabs tabs={project.tabs} label={`${project.shortName} detail`} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
