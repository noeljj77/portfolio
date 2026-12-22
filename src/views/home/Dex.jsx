import PokeSprite from '../../components/PokeSprite.jsx'
import { party } from '../../data/party.js'
import { projects } from '../../data/projects.js'
import { jumpTo, progress, useCurrent, useScrollVar } from '../../scroll.js'
import './Dex.css'

const idOf = (project) => `project-${project.id}`
const IDS = projects.map(idOf)
const number = (dex) => `No. ${String(dex).padStart(3, '0')}`

export default function Dex() {
  const ref = useScrollVar(progress.entering)
  const current = useCurrent(IDS, 58)
  const index = Math.max(0, IDS.indexOf(current))
  const active = projects[index]
  const mon = party[active.id]

  return (
    <section className="dex" id="projects" tabIndex={-1} ref={ref} aria-labelledby="projects-title" style={{ '--accent': mon.accent }}>
      <h2 id="projects-title">Projects</h2>
      <div className="dex-grid">
        <div className="device-hold">
          <div className="device">
            <div className="dpad">
              <i className="dpad-cross" aria-hidden="true" />
              <button type="button" onClick={() => jumpTo(IDS[index - 1])} disabled={index === 0} aria-label="Previous project"><i className="up" /></button>
              <button type="button" onClick={() => jumpTo(IDS[index + 1])} disabled={index === IDS.length - 1} aria-label="Next project"><i className="down" /></button>
            </div>
            <div className="case">
              <div className="bezel">
                <div className="screen" aria-hidden="true" style={{ '--n': index }}>
                  <p className="screen-top"><span>POKéDEX</span><span>{index + 1}/{projects.length}</span></p>
                  <div className="stand">
                    <i className="big-ball" />
                    {projects.map((project, i) => (
                      <div key={project.id} className="mon" data-on={i === index || undefined}>
                        <PokeSprite dex={party[project.id].dex} scale={2} />
                      </div>
                    ))}
                    <i className="scan" key={`scan-${active.id}`} />
                  </div>
                  <div className="info g3">
                    <p><span>{number(mon.dex)}</span> <span>{mon.pokemon.toUpperCase()}</span></p>
                    <p>{mon.kind} Pokémon</p>
                    <p className="plates">{mon.types.map((type) => <b key={type} data-type={type}>{type.toUpperCase()}</b>)}</p>
                    <p className="size"><span>HT {mon.height}</span> <span>WT {mon.weight}</span></p>
                  </div>
                </div>
                <p className="pills" aria-hidden="true"><i /><i /></p>
              </div>
              <div className="side" aria-hidden="true"><i className="led" /><i className="led" /><i className="lens" key={active.id} /></div>
            </div>
            <i className="hinge" aria-hidden="true" />
            <div className="lid" aria-hidden="true">
              <i />
              <div>
                <svg viewBox="0 0 200 200" preserveAspectRatio="none">
                  <g fill="none" stroke="#8a0a14" strokeWidth="40"><path d="M28 92a72 72 0 0 1 143-6" /><path d="M172 108a72 72 0 0 1-143 6" /></g>
                  <circle cx="100" cy="100" r="29" fill="#53b567" stroke="#8a0a14" strokeWidth="5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="entries">{projects.map((project) => <Entry key={project.id} project={project} isCurrent={project === active} />)}</div>
      </div>
    </section>
  )
}

function Entry({ project, isCurrent }) {
  const mon = party[project.id]
  return (
    <article id={idOf(project)} tabIndex={-1} className="entry-card" data-on={isCurrent || undefined} style={{ '--accent': mon.accent }}>
      <p className="entry-mon">{number(mon.dex)} {mon.pokemon}</p>
      <h3>{project.name}</h3>
      <p className="entry-status"><span data-status={project.status}>{project.status}</span>{project.role}</p>
      <p className="entry-sum">{project.summary}</p>
      <dl>
        <dt>Hardest problem</dt><dd>{project.hardest}</dd>
      </dl>
      <ul className="types" aria-label="Built with">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
      <p className="entry-go">
        {project.links.map(({ label, url }, i) => (
          <a key={url} className={i === 0 ? 'btn main' : 'btn'} href={url} aria-label={`${label}: ${project.name}`}>{label}</a>
        ))}
      </p>
    </article>
  )
}
