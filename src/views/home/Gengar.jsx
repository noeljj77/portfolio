import { useEffect, useRef, useState } from 'react'
import PokeSprite from '../../components/PokeSprite.jsx'
import { party } from '../../data/party.js'
import './Gengar.css'

const DISGUISES = Object.values(party).filter(({ pokemon }) => pokemon !== 'Gengar')
const TRICKS = [
  { id: 'mimic', line: (other) => `Gengar? No Gengar here. I'm ${other.pokemon}.` },
  { id: 'lick', line: () => 'Gengar used Lick! Your screen is slimy now.' },
  { id: 'boo', line: () => 'BOO! ...Did that work?' },
  { id: 'dark', line: () => 'Who turned off the lights? (It was Gengar.)' },
]
const TRICK_MS = 2800

/** A Gengar that floats beside the page after the hero, and plays a new trick each time it's poked. */
export default function Gengar() {
  const [awake, setAwake] = useState(false)
  const [count, setCount] = useState(0)
  const [trick, setTrick] = useState(null)
  const [hello, setHello] = useState(false)
  const greeted = useRef(false)
  const other = DISGUISES[Math.floor(count / TRICKS.length) % DISGUISES.length]

  useEffect(() => {
    let timer
    const observer = new IntersectionObserver(([entry]) => {
      setAwake(!entry.isIntersecting)
      if (entry.isIntersecting || greeted.current) return
      greeted.current = true
      setHello(true)
      timer = setTimeout(() => setHello(false), 4500)
    }, { rootMargin: '-35% 0px 0px 0px' })
    observer.observe(document.getElementById('top'))
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!trick) return
    const timer = setTimeout(() => {
      setTrick(null)
      setCount((n) => n + 1)
    }, TRICK_MS)
    return () => clearTimeout(timer)
  }, [trick])

  const poke = () => {
    if (trick) return
    setHello(false)
    setTrick(TRICKS[count % TRICKS.length])
  }
  const line = trick ? trick.line(other) : hello ? 'Psst. Poke me.' : ''

  return (
    <>
      <div className="goofy" data-trick={trick?.id} hidden={!awake && !trick}>
        <p className={line ? 'says g3' : 'sr-only'} aria-live="polite">{line}</p>
        <button type="button" onClick={poke} aria-label="Poke the floating Gengar">
          <span className="body">
            <PokeSprite key={trick?.id === 'mimic' ? other.dex : 94} dex={trick?.id === 'mimic' ? other.dex : 94} scale={2} />
          </span>
        </button>
      </div>
      {trick?.id === 'lick' && <i className="tongue" aria-hidden="true" />}
      {trick?.id === 'dark' && <div className="blackout" aria-hidden="true"><i /><i /><b /></div>}
    </>
  )
}
