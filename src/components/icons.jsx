/**
 * Inline icons. Hand-written 16px-grid SVGs rather than an icon package — nine
 * glyphs is not worth a dependency or a network request. All are decorative:
 * every icon here sits next to a text label or inside a labelled control.
 */

const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function ArrowUpRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M5.75 4.5h5.75v5.75" />
    </svg>
  )
}

export function ArrowDown(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 3v10" />
      <path d="M3.75 8.75 8 13l4.25-4.25" />
    </svg>
  )
}

export function ArrowRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8h10" />
      <path d="M8.75 3.75 13 8l-4.25 4.25" />
    </svg>
  )
}

export function Mail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5" />
      <path d="m2.5 4.75 5.5 4 5.5-4" />
    </svg>
  )
}

export function Phone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5.4 2.5H3.2a1.2 1.2 0 0 0-1.2 1.3c.3 4.6 4.1 8.4 8.7 8.7a1.2 1.2 0 0 0 1.3-1.2V9.1l-2.4-.8-1.2 1.2a9.4 9.4 0 0 1-3.4-3.4l1.2-1.2Z" />
    </svg>
  )
}

export function Download(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 2.5v7" />
      <path d="M4.75 6.75 8 10l3.25-3.25" />
      <path d="M2.75 12.75h10.5" />
    </svg>
  )
}

export function GitHub(props) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 .2a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5 0-.5 0-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.6 7.6 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.5 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2.1 0 3.1-1.8 3.8-3.6 4 .3.3.5.8.5 1.6v2.3c0 .2.2.5.6.4A8 8 0 0 0 8 .2Z" />
    </svg>
  )
}

export function LinkedIn(props) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.4 5.9H1.2V15h2.2V5.9ZM2.3 1a1.3 1.3 0 1 0 0 2.6A1.3 1.3 0 0 0 2.3 1ZM14.8 9.7c0-2.4-1.3-3.9-3.2-3.9-1.2 0-2 .6-2.4 1.3V5.9H7V15h2.2v-4.8c0-1.1.4-1.9 1.4-1.9s1.3.7 1.3 1.8V15h2.2V9.7Z" />
    </svg>
  )
}

export function Close(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  )
}

export function Menu(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 5h11M2.5 11h11" />
    </svg>
  )
}

export function Plus({ open = false, ...props }) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8h10" />
      {!open && <path d="M8 3v10" />}
    </svg>
  )
}
