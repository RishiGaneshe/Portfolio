/**
 * Technology tags. A list, because that is what it is — screen readers get the
 * count and can skip it, and there are no proficiency bars to misrepresent.
 */
export function Chips({ items, label, accent = false, className = '' }) {
  return (
    <ul className={['chips', className].filter(Boolean).join(' ')} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={accent ? 'chip chip--accent' : 'chip'}>
          {item}
        </li>
      ))}
    </ul>
  )
}
