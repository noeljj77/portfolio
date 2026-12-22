import { lake, mountains, shore, sky } from '../../art/nightScene.js'
import { player } from '../../art/player.js'
import PokeSprite from '../../components/PokeSprite.jsx'
import SceneLayer from '../../components/SceneLayer.jsx'
import Sprite from '../../components/Sprite.jsx'
import { profile } from '../../data/profile.js'
import { progress, useScrollVar } from '../../scroll.js'
import './Hero.css'

export default function Hero() {
  const ref = useScrollVar(progress.leaving)
  return (
    <section className="hero" id="top" tabIndex={-1} ref={ref} aria-label="Introduction">
      <SceneLayer paint={sky} className="far" />
      <SceneLayer paint={mountains} className="mid" />
      <div className="flight"><PokeSprite dex={384} shiny scale={3} className="hover" /></div>
      <SceneLayer paint={lake} fps={6} className="near" />
      <SceneLayer paint={shore} />
      <div className="watchers" aria-hidden="true">
        <Sprite grid={player.up.stand} scale={4} />
        <PokeSprite dex={94} back scale={2} />
      </div>
      <div className="hero-text">
        <h1>Noel John Jacob</h1>
        <p className="hero-role">{profile.role}</p>
        <p>I build full-stack web apps, and I've written a native Windows app in Rust.</p>
        <p className="hero-actions">
          <a className="btn main" href="#/projects">View projects</a>
          <a className="btn" href={profile.resume} download>Download résumé</a>
        </p>
      </div>
      <p className="scroll-cue" aria-hidden="true">Scroll to explore</p>
    </section>
  )
}
