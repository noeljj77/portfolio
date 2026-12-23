import HarbourCanvas from '../../components/HarbourCanvas.jsx'
import { progress, useScrollVar } from '../../scroll.js'
import './Arcade.css'

export default function Arcade() {
  const ref = useScrollVar(progress.entering)
  return (
    <section className="arcade" id="play-town" tabIndex={-1} ref={ref} aria-labelledby="play-title">
      <div className="handheld" aria-hidden="true">
        <div className="handheld-screen"><HarbourCanvas /><span>PORT MAIN</span></div>
        <div className="handheld-keys"><i className="cross" /><i className="round" /><i className="round" /></div>
      </div>
      <div>
        <h2 id="play-title">There's a game in here too</h2>
        <p>Port Main is a small town you can walk around. Six Pokémon live there, one for each of my projects.</p>
        <p><a className="btn main" href="#/game">Start the game</a></p>
      </div>
    </section>
  )
}
