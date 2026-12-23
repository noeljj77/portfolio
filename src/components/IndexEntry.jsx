import { party } from '../data/party.js'
import { projects } from '../data/projects.js'
import Dialog from './Dialog.jsx'
import PokeSprite from './PokeSprite.jsx'
import './IndexEntry.css'

/** Pokédex entry for one project and the Pokémon that stands for it. */
export default function IndexEntry({ id, onClose }) {
  const project = projects.find((item) => item.id === id)
  const mon = party[id]

  return (
    <Dialog className="entry" label={`${project.name}, ${mon.pokemon}`} onClose={onClose}>
      <p className="entry-top"><span>POKéDEX</span><span>{projects.indexOf(project) + 1}/{projects.length}</span></p>
      <div className="entry-body" style={{ '--accent': mon.accent }}>
        <div className="entry-side">
          <div className="portrait"><PokeSprite dex={mon.dex} scale={2} /></div>
          <div className="entry-data g3">
            <p>No. {String(mon.dex).padStart(3, '0')} {mon.pokemon.toUpperCase()}</p>
            <p>{mon.kind} Pokémon</p>
            <p className="plates">{mon.types.map((type) => <b key={type} data-type={type}>{type.toUpperCase()}</b>)}</p>
          </div>
        </div>
        <div>
          <h2>{project.name}</h2>
          <p className="entry-note">{project.status}, {project.role.toLowerCase()}</p>
          <p>{project.summary}</p>
          <dl>
            <dt>Hardest problem</dt><dd>{project.hardest}</dd>
            <dt>Built with</dt><dd>{project.stack.join(', ')}</dd>
          </dl>
          <p className="entry-links">
            {project.links.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={`${label}: ${project.name}`}>{label}</a>)}
          </p>
        </div>
      </div>
    </Dialog>
  )
}
