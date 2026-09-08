import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { TraceSpine } from './components/TraceSpine'
import { useScrollProgressVar } from './hooks/useScrollProgress'
import { Capabilities } from './sections/Capabilities'
import { CaseStudies } from './sections/CaseStudies'
import { Contact } from './sections/Contact'
import { Engineering } from './sections/Engineering'
import { Hero } from './sections/Hero'
import { Profile } from './sections/Profile'
import { Work } from './sections/Work'

/**
 * Page shell. The section order is the argument the site makes: who this is,
 * where he has worked, what he has built, how he thinks about building it,
 * what he works with, how to reach him.
 *
 * Scroll progress is written to a CSS custom property rather than held in
 * state, so scrolling this page causes no React work at all.
 * new push
 */
export default function App() {
  useScrollProgressVar()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav />
      <TraceSpine />

      <main id="main">
        <Hero />
        <Profile />
        <Work />
        <CaseStudies />
        <Engineering />
        <Capabilities />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
