import { useId, useRef, useState } from 'react'

/**
 * Progressive disclosure for case-study detail, built on the ARIA tabs pattern:
 * roving tabindex, arrow-key navigation, Home/End, and a focusable panel so
 * keyboard users land on the content they just selected.
 */
export function Tabs({ tabs, label }) {
  const [active, setActive] = useState(0)
  const buttons = useRef([])
  const uid = useId()

  const tabId = (index) => `${uid}-tab-${tabs[index].id}`
  const panelId = (index) => `${uid}-panel-${tabs[index].id}`

  const select = (index) => {
    const next = (index + tabs.length) % tabs.length
    setActive(next)
    buttons.current[next]?.focus()
  }

  const onKeyDown = (event) => {
    const moves = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: tabs.length - 1,
    }

    if (!(event.key in moves)) return
    event.preventDefault()
    select(moves[event.key])
  }

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              buttons.current[index] = node
            }}
            type="button"
            role="tab"
            id={tabId(index)}
            className="tabs__tab"
            aria-selected={index === active}
            aria-controls={panelId(index)}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={panelId(index)}
          aria-labelledby={tabId(index)}
          className="tabs__panel"
          tabIndex={0}
          hidden={index !== active}
        >
          <DefList items={tab.items} />
        </div>
      ))}
    </div>
  )
}

/** Term/detail pairs. A description list is the honest element for this shape. */
export function DefList({ items, className = '' }) {
  return (
    <dl className={['deflist', className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <div className="deflist__row" key={item.term}>
          <dt className="deflist__term">{item.term}</dt>
          <dd className="deflist__detail">{item.detail}</dd>
        </div>
      ))}
    </dl>
  )
}
