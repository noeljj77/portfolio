import { trainer } from '../../art/trainer.js'
import PokeSprite from '../../components/PokeSprite.jsx'
import Sprite from '../../components/Sprite.jsx'
import { education } from '../../data/education.js'
import { party } from '../../data/party.js'
import { profile } from '../../data/profile.js'
import { projects } from '../../data/projects.js'
import { useReveal } from '../../scroll.js'
import './About.css'

/** Tilts the card towards the pointer and moves its shine. */
function tilt({ currentTarget: card, clientX, clientY, pointerType }) {
  if (pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const box = card.getBoundingClientRect()
  const x = (clientX - box.left) / box.width
  const y = (clientY - box.top) / box.height
  card.style.setProperty('--ry', `${(x - 0.5) * 16}deg`)
  card.style.setProperty('--rx', `${(0.5 - y) * 12}deg`)
  card.style.setProperty('--shine', `${x * 100}% ${y * 100}%`)
}
const settle = ({ currentTarget: card }) => ['--rx', '--ry', '--shine'].forEach((name) => card.style.removeProperty(name))

export default function About() {
  const ref = useReveal()
  const [degree] = education
  return (
    <section className="about" id="about" tabIndex={-1} ref={ref} aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title">About me</h2>
        <p>{profile.about}</p>
        <p className="about-links"><a href={profile.resume} download>Download résumé</a></p>
      </div>
      <div className="card-hold">
        <div className="trainer" onPointerMove={tilt} onPointerLeave={settle}>
          <p className="trainer-title"><i className="ball" aria-hidden="true" />TRAINER CARD</p>
          <div className="trainer-main">
            <dl>
              <div><dt>NAME</dt><dd>{profile.name}</dd></div>
              <div><dt>DEGREE</dt><dd>{degree.title}</dd></div>
              <div><dt>SCHOOL</dt><dd>{degree.school}</dd></div>
              <div><dt>CGPA</dt><dd>{degree.result.replace('CGPA ', '')}</dd></div>
              <div><dt>GITHUB</dt><dd><a href={profile.github}>noeljj77</a></dd></div>
            </dl>
            <div className="portrait-box"><Sprite grid={trainer} scale={4} /></div>
          </div>
          <ul className="trainer-party" aria-label="Project party">
            {projects.map(({ id, name }) => (
              <li key={id}>
                <a href={`#/project-${id}`} aria-label={`${name}, ${party[id].pokemon}`} style={{ '--accent': party[id].accent }}>
                  <PokeSprite dex={party[id].dex} scale={1} loading="lazy" />
                  <span>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
