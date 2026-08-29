import { about, education, profile, profileFacts } from '../data/profile'
import { Portrait } from '../components/Portrait'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'

export function Profile() {
  return (
    <section className="section" id="profile" aria-labelledby="profile-title">
      <div className="container container--wide">
        <SectionHeader
          num="01"
          kicker="Profile"
          title="Backend engineering, from the endpoint down"
          titleId="profile-title"
          lede="Node.js and PostgreSQL by trade; transactions, concurrency and failure modes by preference."
        />

        <div className="profile__grid">
          <Reveal className="profile__copy">
            {about.map((paragraph, index) => (
              <p className={index === 0 ? 'profile__lead-para' : undefined} key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className="profile__rail" delay={80}>
            <div className="profile__portrait">
              <Portrait
                sizes="(width >= 1100px) 300px, (width >= 760px) 34vw, 68vw"
                alt={`${profile.name} at work`}
              />
            </div>

            <dl className="facts">
              {profileFacts.map((fact) => (
                <div className="facts__row" key={fact.label}>
                  <dt className="label">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="edu">
          <h3 className="edu__title label">Education</h3>
          <ul className="edu__list">
            {education.map((entry) => (
              <li className="edu__item" key={entry.degree}>
                <span className="edu__degree">{entry.degree}</span>
                <span className="edu__inst">{entry.institution}</span>
                <span className="edu__meta">
                  {entry.location} · {entry.period}
                </span>
                <span className="edu__result">{entry.result}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
