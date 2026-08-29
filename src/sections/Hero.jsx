import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { ArrowDown, ArrowUpRight, Download } from '../components/icons'
import backdrop from '../assets/hero-bg-1672.webp'

const [current] = experience

const stackStrip = ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'AWS', 'Docker']

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      {/* The photograph is the surface the hero is written on, not an object
          placed inside it: one full-bleed frame, cover-cropped, with the subject
          held to the right so the copy lands on the dark half the picture
          already has. Nothing is composited on top of the photograph itself —
          the only additions are the scrim gradients, which darken and never
          draw. */}
      <div className="hero__stage">
        <div className="hero__backdrop">
          <img
            className="hero__backdrop-img"
            src={backdrop}
            width="1672"
            height="941"
            alt={`${profile.name}, backend engineer`}
            fetchPriority="high"
            decoding="sync"
            draggable="false"
          />
          <span className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="hero__inner container container--wide">
          <div className="hero__copy">
            {/* The spans are the two display lines; the space between them is what
                keeps the accessible name "Abhishek Ganeshe" rather than one word. */}
            <h1 className="hero__name" id="hero-title">
              <span>{profile.firstName}</span> <span>{profile.lastName}</span>
            </h1>

            <p className="hero__statement">{profile.statement}</p>
            <p className="hero__lead">{profile.lead}</p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#case-studies">
                Read the case studies
                <ArrowUpRight className="btn__arrow" />
              </a>
              <a className="btn btn--ghost" href={profile.resume} download>
                <Download />
                Résumé
              </a>
            </div>

            <dl className="hero__now">
              <dt className="label">Currently</dt>
              <dd>
                {current.role} at{' '}
                <a className="tlink" href={current.url} target="_blank" rel="noreferrer noopener">
                  {current.company}
                </a>
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="hero__strip">
        <div className="container container--wide hero__strip-inner">
          <ul className="hero__stack" aria-label="Core stack">
            {stackStrip.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="hero__cue" href="#profile">
            <span className="label">Scroll</span>
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  )
}
