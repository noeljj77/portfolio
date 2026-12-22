import { player } from '../../art/player.js'
import Sprite from '../../components/Sprite.jsx'
import { education, schooling } from '../../data/education.js'
import { experience } from '../../data/experience.js'
import { progress, useScrollVar } from '../../scroll.js'
import './Route.css'

/** Swaps the walker's feet as the page scrolls, so it steps only when the reader does. */
const step = (value, element) => {
  element.dataset.foot = Math.floor(value * 60) % 3
}

export default function Route() {
  const ref = useScrollVar(progress.passingMiddle, step)
  return (
    <section className="route" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <h2 id="experience-title">Experience and education</h2>
      <div className="trail" ref={ref}>
        <div className="track" aria-hidden="true">
          <div className="walker">
            <Sprite grid={player.down.stand} scale={3} className="f0" />
            <Sprite grid={player.down.step} scale={3} className="f1" />
            <Sprite grid={player.down.step} scale={3} className="f2" />
          </div>
        </div>
        <ol>
          {experience.map((job) => (
            <li key={job.id} id={`job-${job.id}`} tabIndex={-1}>
              <p className="when">{job.dates}</p>
              <h3>{job.role}</h3>
              <p className="where">{job.company}, {job.location}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
          {education.map((item) => (
            <li key={item.title}>
              <p className="when">{item.dates}</p>
              <h3>{item.title}</h3>
              <p className="where">{item.school}, {item.result}</p>
            </li>
          ))}
          <li className="minor">
            <h3>{schooling.school}</h3>
            {schooling.results.map((result) => <p key={result} className="where">{result}</p>)}
          </li>
        </ol>
      </div>
    </section>
  )
}
