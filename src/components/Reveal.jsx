import { useInView } from '../hooks/useInView'

/**
 * Scroll reveal wrapper. The animation is pure CSS (`.reveal` / `.is-in`), so
 * with reduced motion the class is inert and content simply appears — nothing
 * here gates whether the element renders.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={['reveal', inView ? 'is-in' : '', className].filter(Boolean).join(' ')}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
