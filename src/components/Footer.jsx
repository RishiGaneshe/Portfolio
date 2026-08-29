import { profile } from '../data/profile'
import { ArrowDown } from './icons'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="foot">
      <div className="container container--wide foot__inner">
        <p className="foot__id">
          <span className="foot__name">{profile.name}</span>
          <span className="foot__role label">{profile.positioning}</span>
        </p>

        <p className="foot__note label">
          © {year} · Built with React and Vite · No trackers, no third-party scripts
        </p>

        <a className="foot__top" href="#top">
          <span className="label">Back to top</span>
          <ArrowDown className="foot__top-icon" />
        </a>
      </div>
    </footer>
  )
}
