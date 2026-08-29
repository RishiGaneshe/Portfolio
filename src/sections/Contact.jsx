import { profile } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail, Phone } from '../components/icons'

const channels = [
  { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { id: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: Phone },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: '/in/abhishek-ganeshe',
    href: profile.linkedin,
    Icon: LinkedIn,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: `@${profile.githubHandle}`,
    href: profile.github,
    Icon: GitHub,
    external: true,
  },
]

export function Contact() {
  return (
    <section className="section section--raise" id="contact" aria-labelledby="contact-title">
      <div className="container container--wide">
        <SectionHeader
          num="06"
          kicker="Contact"
          title="Get in touch"
          titleId="contact-title"
          lede="Email is the fastest route. The résumé carries the same facts on a single page."
        />

        <div className="contact">
          <Reveal className="contact__pitch">
            <p className="contact__statement">{profile.statement}</p>
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <Mail />
              {profile.email}
            </a>
            <a className="btn btn--ghost" href={profile.resume} download>
              <Download />
              Download résumé
            </a>
          </Reveal>

          <Reveal className="contact__channels" delay={80}>
            <ul>
              {channels.map(({ id, label, value, href, Icon, external }) => (
                <li key={id}>
                  <a
                    className="channel"
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  >
                    <span className="channel__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="channel__label label">{label}</span>
                    <span className="channel__value">{value}</span>
                    {external ? <ArrowUpRight className="channel__arrow" /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
