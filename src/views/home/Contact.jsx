import { useState } from 'react'
import PokeSprite from '../../components/PokeSprite.jsx'
import { profile } from '../../data/profile.js'
import { useReveal } from '../../scroll.js'
import './Contact.css'

const POKES = [
  'Snorlax is fast asleep at the end of the page.',
  'You poked Snorlax. Nothing happened.',
  'Snorlax rolled over. It dreams of snacks.',
  "It's not very effective. Try one of the buttons instead.",
]

export default function Contact() {
  const ref = useReveal()
  const [pokes, setPokes] = useState(0)
  return (
    <section className="contact-battle" id="contact" tabIndex={-1} ref={ref} aria-labelledby="contact-title">
      <div className="arena">
        <h2 id="contact-title">Get in touch</h2>
        <button type="button" className="snorlax" onClick={() => setPokes((count) => (count + 1) % POKES.length)} aria-label="Poke Snorlax">
          <span key={pokes} className={pokes ? 'poked' : undefined}><PokeSprite dex={143} scale={3} loading="lazy" /></span>
        </button>
      </div>
      <div className="battle-box">
        <div>
          <p className="battle-line">{profile.contactLine}</p>
          <p className="battle-note" aria-live="polite">{POKES[pokes]}</p>
        </div>
        <ul>
          <li><a href={`mailto:${profile.email}`}>Email</a></li>
          <li><a href={profile.github}>GitHub</a></li>
          <li><a href={profile.linkedin}>LinkedIn</a></li>
          <li><a href={profile.resume} download>Résumé</a></li>
        </ul>
      </div>
      <p className="address"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
    </section>
  )
}
