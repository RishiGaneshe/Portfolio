import { Reveal } from './Reveal'

/**
 * Section header: index number, kicker, heading and lede.
 * `titleId` is passed back up so the <section> can point aria-labelledby at it.
 */
export function SectionHeader({ num, kicker, title, titleId, lede }) {
  return (
    <Reveal as="header" className="sec-head">
      <div className="sec-head__lead">
        <div className="sec-head__top">
          <span className="sec-head__num">{num}</span>
          <span className="label">{kicker}</span>
        </div>
        <h2 className="sec-head__title" id={titleId}>
          {title}
        </h2>
      </div>
      {lede ? <p className="sec-head__lede">{lede}</p> : null}
    </Reveal>
  )
}
