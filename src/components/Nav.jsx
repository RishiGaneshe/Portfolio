import { useEffect, useRef, useState } from 'react'
import { profile, sections } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { Close, Download, Menu } from './icons'
import { NavMenu } from './NavMenu'

const ids = sections.map((section) => section.id)

export function Nav() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const toggle = useRef(null)
  const panel = useRef(null)
  const sentinel = useRef(null)

  // The bar gains a surface once the page has moved. Watching a 1px sentinel
  // keeps this off the scroll path — no listener, no per-frame work.
  useEffect(() => {
    const node = sentinel.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      threshold: 1,
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Open menu: lock the page, close on Escape, move focus into the panel.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }

    // Widening past the desktop breakpoint hides the panel in CSS, so the lock
    // has to be released too or the page would be stuck.
    const desktop = window.matchMedia('(width >= 1024px)')
    const onBreakpoint = (event) => {
      if (event.matches) setOpen(false)
    }

    document.body.classList.add('is-locked')
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    panel.current?.querySelector('a')?.focus()

    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    toggle.current?.focus()
  }

  return (
    <>
      <div ref={sentinel} className="nav-sentinel" aria-hidden="true" />

      <header className={solid ? 'nav is-solid' : 'nav'}>
        <div className="nav__inner container container--wide">
          <a className="nav__brand" href="#top">
            <span className="nav__mark" aria-hidden="true" />
            <span className="nav__brand-text">
              <span className="nav__name">{profile.name}</span>
              <span className="nav__role">{profile.positioning}</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Sections">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={active === section.id ? 'nav__link is-active' : 'nav__link'}
                aria-current={active === section.id ? 'true' : undefined}
              >
                <span className="nav__link-num" aria-hidden="true">
                  {section.num}
                </span>
                {section.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="btn btn--ghost nav__cv" href={profile.resume} download>
              <Download />
              <span className="nav__cv-label">Résumé</span>
            </a>

            <button
              ref={toggle}
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="nav-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <Close /> : <Menu />}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>

        <div className="nav__progress" aria-hidden="true">
          <span className="nav__progress-fill" />
        </div>
      </header>

      {/* Outside the bar on purpose: the bar's backdrop-filter would otherwise be
          the containing block for this fixed panel. See nav.css. */}
      <NavMenu id="nav-menu" panelRef={panel} open={open} active={active} onClose={closeMenu} />
    </>
  )
}
