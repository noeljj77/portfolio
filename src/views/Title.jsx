import { useEffect } from 'react'
import HarbourCanvas from '../components/HarbourCanvas.jsx'
import { profile } from '../data/profile.js'
import './Title.css'

/** Up and down arrows move between menu items, as they would on a handheld. */
function moveFocus(event) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const items = [...event.currentTarget.querySelectorAll('a, button')]
  const next = items.indexOf(document.activeElement) + step
  items[(next + items.length) % items.length].focus()
}

export default function Title() {
  useEffect(() => {
    document.title = `${profile.name} | Full-stack developer`
  }, [])

  return (
    <main className="title">
      <HarbourCanvas />
      <header>
        <h1>{profile.name.toUpperCase()}</h1>
        <p className="role">{profile.role}</p>
      </header>
      <nav className="title-menu box" aria-label="Main menu" onKeyDown={moveFocus}>
        <p className="start" aria-hidden="true">PRESS START</p>
        <ul>
          <li><a href="#/play">NEW GAME <small>Early sample of the town</small></a></li>
          <li><a href="#/quick">QUICK VIEW <small>Recruiter? Start here</small></a></li>
          <li><a href="#/">BACK TO SITE</a></li>
        </ul>
      </nav>
    </main>
  )
}
