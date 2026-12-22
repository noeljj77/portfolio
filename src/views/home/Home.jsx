import { useEffect } from 'react'
import { profile } from '../../data/profile.js'
import { jumpTo, useCurrent, useScrollVar } from '../../scroll.js'
import About from './About.jsx'
import Arcade from './Arcade.jsx'
import Contact from './Contact.jsx'
import Dex from './Dex.jsx'
import Footer from './Footer.jsx'
import Gengar from './Gengar.jsx'
import Hero from './Hero.jsx'
import Route from './Route.jsx'
import Skills from './Skills.jsx'
import './Home.css'

const NAV = [
  ['projects', 'Projects'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]
const SECTIONS = ['top', 'projects', 'about', 'experience', 'skills', 'play-town', 'contact']
const wholePage = (rect, view) => Math.min(1, Math.max(0, -rect.top / (rect.height - view)))

/** Hash links inside the page scroll smoothly, even when the hash hasn't changed. */
function followHash(event) {
  const href = event.target.closest('a')?.getAttribute('href')
  if (!href?.startsWith('#/') || event.metaKey || event.ctrlKey) return
  const id = href.slice(2)
  if (!document.getElementById(id)) return
  event.preventDefault()
  window.history.replaceState(null, '', href)
  jumpTo(id)
}

export default function Home({ target }) {
  const pageRef = useScrollVar(wholePage)
  const current = useCurrent(SECTIONS)

  useEffect(() => {
    document.title = `${profile.name} | Full-stack developer`
    if (target) document.getElementById(target)?.scrollIntoView()
  }, [target])

  return (
    <div className="home" ref={pageRef} onClick={followHash}>
      <a className="skip" href="#/projects">Skip to projects</a>
      <header className="bar">
        <div className="bar-in">
          <a className="brand" href="#/top"><i className="ball" aria-hidden="true" />Noel John Jacob</a>
          <nav aria-label="Main">
            {NAV.map(([id, label]) => <a key={id} href={`#/${id}`} aria-current={current === id ? 'true' : undefined}>{label}</a>)}
          </nav>
          <a className="play-link" href="#/game">Play</a>
        </div>
        <div className="exp" aria-hidden="true" />
      </header>
      <main>
        <Hero />
        <Dex />
        <About />
        <Route />
        <Skills />
        <Arcade />
        <Contact />
      </main>
      <Gengar />
      <Footer />
    </div>
  )
}
