import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import PokeSprite from '../../components/PokeSprite.jsx'
import { party } from '../../data/party.js'
import './Gengar.css'

const DISGUISES = Object.values(party).filter(({ pokemon }) => pokemon !== 'Gengar')
/** Each trick has its own hiding place. Playing one moves the eyes on to the next. */
const TRICKS = [
  { id: 'boo', hideout: 'about', line: () => 'BOO! ...Did that work?' },
  { id: 'lick', hideout: 'skills', line: () => 'Gengar used Lick! Your screen is slimy now.' },
  { id: 'mimic', hideout: 'experience', line: (other) => `Gengar? No Gengar here. I'm ${other.pokemon}.` },
  { id: 'dark', hideout: 'contact', line: () => 'Who turned off the lights? (It was Gengar.)' },
]
const TRICK_MS = 2800

/** A hidden Gengar. Only its eyes show, faintly, until someone clicks them. */
export default function Gengar() {
  const [count, setCount] = useState(0)
  const [spot, setSpot] = useState(null)
  const [hideout, setHideout] = useState(null)
  const trick = TRICKS[count % TRICKS.length]
  const other = DISGUISES[Math.floor(count / TRICKS.length) % DISGUISES.length]
  const dex = trick.id === 'mimic' ? other.dex : 94
  const line = spot ? trick.line(other) : ''

  useEffect(() => setHideout(document.getElementById(trick.hideout)), [trick])

  useEffect(() => {
    if (!spot) return
    const timer = setTimeout(() => {
      setSpot(null)
      setCount((n) => n + 1)
    }, TRICK_MS)
    return () => clearTimeout(timer)
  }, [spot])

  const wake = ({ currentTarget }) => {
    if (spot) return
    const { left, top } = currentTarget.getBoundingClientRect()
    setSpot({ '--x': `${left}px`, '--y': `${top}px` })
  }

  return (
    <>
      {hideout && createPortal(
        <button type="button" className="eyes" onClick={wake} data-out={spot ? '' : undefined} aria-label="Something in the dark"><i /><i /></button>,
        hideout,
      )}
      <p className="sr-only" aria-live="polite">{line}</p>
      {spot && (
        <div className="goofy" data-trick={trick.id} style={spot} aria-hidden="true">
          <p className="says g3">{line}</p>
          <span className="ghost"><PokeSprite dex={dex} scale={2} /></span>
        </div>
      )}
      {spot && trick.id === 'lick' && <i className="tongue" aria-hidden="true" />}
      {spot && trick.id === 'dark' && <div className="blackout" aria-hidden="true"><i /><i /><b /></div>}
    </>
  )
}
