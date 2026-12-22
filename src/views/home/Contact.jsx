import { useState } from 'react'
import PokeSprite from '../../components/PokeSprite.jsx'
import { profile } from '../../data/profile.js'
import './Contact.css'

const POKES = [
  'Snorlax is guarding the contact menu. It fell asleep.',
  'You poked Snorlax. Nothing happened.',
  'Snorlax rolled over. It dreams of snacks.',
  'Snorlax is out of HP. It used Rest and went back to sleep.',
]

export default function Contact() {
  const [pokes, setPokes] = useState(0)
  const health = 1 - pokes / (POKES.length - 1)
  return (
    <section className="contact-battle" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>
      <div className="arena">
        <div className="hp-box g3" aria-hidden="true">
          <p>SNORLAX</p>
          <p className="hp"><b>HP</b><span><i style={{ transform: `scaleX(${health})` }} data-low={health < 0.5 || undefined} /></span></p>
        </div>
        <button type="button" className="foe" onClick={() => setPokes((count) => (count + 1) % POKES.length)} aria-label="Poke Snorlax">
          <span key={pokes} className={pokes ? 'poked' : undefined}><PokeSprite dex={143} scale={3} /></span>
        </button>
      </div>
      <div className="battle-box">
        <div>
          <p className="battle-line">{profile.contactLine}</p>
          <p className="battle-note" aria-live="polite">{POKES[pokes]}</p>
        </div>
        <ul className="g3">
          <li><a href={`mailto:${profile.email}`}>EMAIL</a></li>
          <li><a href={profile.github}>GITHUB</a></li>
          <li><a href={profile.linkedin}>LINKEDIN</a></li>
          <li><a href={profile.resume} download>RÉSUMÉ</a></li>
        </ul>
      </div>
      <p className="address"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
    </section>
  )
}
