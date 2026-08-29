import meInSuit from '../assets/me-in-suit-2.webp'

/**
 * The one portrait the page still places as an object rather than a surface —
 * the hero's photograph is a full-bleed background, so this is Profile's only
 * figure.
 */
export function Portrait({
  sizes = '(width >= 900px) 40vw, 90vw',
  alt,
  className = '',
  priority = false,
}) {
  return (
    <img
      className={className}
      src={meInSuit}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      draggable="false"
    />
  )
}
