/**
 * Linear flow diagram. Built from an ordered list rather than an SVG, so the
 * sequence is real text for assistive technology and the whole thing reflows to
 * a single column on narrow screens instead of scrolling sideways.
 */
export function Flow({ nodes, caption, tone = 'accent', className = '' }) {
  return (
    <figure className={['flow', `flow--${tone}`, className].filter(Boolean).join(' ')}>
      <ol className="flow__track">
        {nodes.map((node) => (
          <li className="flow__node" key={node.label}>
            <span className="flow__label">{node.label}</span>
            {node.meta ? <span className="flow__meta">{node.meta}</span> : null}
          </li>
        ))}
      </ol>
      {caption ? <figcaption className="dgm__caption">{caption}</figcaption> : null}
    </figure>
  )
}
