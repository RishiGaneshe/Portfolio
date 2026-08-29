import { profile, sections } from '../data/profile'
import { Download, GitHub, LinkedIn, Mail } from './icons'

/**
 * Small-screen menu. Rendered as a modal surface: the page behind it is locked,
 * Escape closes it, and it is removed from the accessibility tree when hidden
 * rather than merely moved off-screen.
 */
export function NavMenu({ id, panelRef, open, active, onClose }) {
  return (
    <div id={id} ref={panelRef} className="navmenu" hidden={!open}>
      <nav className="navmenu__nav" aria-label="Sections">
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={['navmenu__link', active === section.id ? 'is-active' : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-current={active === section.id ? 'true' : undefined}
                onClick={onClose}
              >
                <span className="navmenu__num">{section.num}</span>
                <span>{section.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navmenu__foot">
        <a className="btn btn--primary" href={profile.resume} download onClick={onClose}>
          <Download />
          Download résumé
        </a>

        <div className="navmenu__contact">
          <a className="xlink" href={`mailto:${profile.email}`}>
            <Mail />
            {profile.email}
          </a>
          <div className="navmenu__social">
            <a
              className="icon-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <GitHub />
              <span className="sr-only">GitHub profile</span>
            </a>
            <a
              className="icon-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <LinkedIn />
              <span className="sr-only">LinkedIn profile</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
